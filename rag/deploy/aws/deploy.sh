#!/bin/bash
# Déploiement sur l'instance EC2 (lancé toutes les 3 minutes par chati-deploy.timer via /opt/chati/run.sh,
# qui extrait la dernière archive dans /opt/chati/rel). Idempotent : attend les secrets SSM, puis
# construit et (re)démarre quand l'archive, un secret ou les conteneurs ont changé.
# Secrets SSM (SecureString, /chati/...) : OPENAI_API_KEY (ou GROQ_API_KEY), FIREBASE_PROJECT_ID,
# FIREBASE_SERVICE_ACCOUNT_JSON, SESSION_SECRET. Facultatif : DOMAIN (String), nom de domaine public
# (ex. chatin.abdennour.tech, enregistrement DNS A vers l'IP élastique, sans proxy) ; l'adresse sslip.io
# y redirige alors.
set -euo pipefail
R=${AWS_REGION:-eu-north-1}; D=/opt/chati; REL=$D/rel; cd $D
HOST=$(cat $D/host)
# Rapport de diagnostic envoyé dans S3 (diag/diag.txt) à chaque exécution : aucun secret, seulement des états.
diag() {
  { echo "== $(date -u +%FT%TZ) exit=$?"; echo "-- secrets non vides :"; for n in OPENAI_API_KEY FIREBASE_PROJECT_ID FIREBASE_SERVICE_ACCOUNT_JSON SESSION_SECRET; do
      v=$(aws ssm get-parameter --region "$R" --name "/chati/$n" --with-decryption --query Parameter.Value --output text 2>&1 | head -c 200); case "$v" in *rror*|*enied*|*xception*) echo "$n: ERREUR $v";; "") echo "$n: vide";; *) echo "$n: ok";; esac; done
    echo "-- minuteur :"; systemctl list-timers chati-deploy.timer --no-pager 2>&1 | head -5; systemctl status chati-deploy.service --no-pager 2>&1 | tail -8
    echo "-- docker :"; docker ps -a --format '{{.Names}} {{.Status}}' 2>&1; docker buildx version 2>&1 | head -1; docker compose version 2>&1 | head -1
    echo "-- journal de déploiement :"; tail -n 60 /var/log/chati-deploy.log 2>&1
    echo "-- installation initiale :"; tail -n 15 /var/log/chati-setup.log 2>&1; } > /tmp/diag.txt 2>&1
  aws s3 cp /tmp/diag.txt "s3://chati-beta-430030410721/diag/diag.txt" --region "$R" --only-show-errors || true
}
trap diag EXIT
p() { aws ssm get-parameter --region "$R" --name "/chati/$1" --with-decryption --query Parameter.Value --output text 2>/dev/null || true; }
# Docker sur Amazon Linux embarque un buildx trop ancien : compose exige 0.17 ou plus pour construire.
BUILDX_MIN=0.17.0; BUILDX_PIN=v0.19.3
cur=$(docker buildx version 2>/dev/null | awk '{print $2}' | sed 's/^v//' | cut -d- -f1)
if [ -z "$cur" ] || [ "$(printf '%s\n%s\n' "$BUILDX_MIN" "$cur" | sort -V | head -1)" != "$BUILDX_MIN" ]; then
  echo "buildx ${cur:-absent} -> $BUILDX_PIN"
  mkdir -p /usr/local/lib/docker/cli-plugins
  curl -fSL "https://github.com/docker/buildx/releases/download/$BUILDX_PIN/buildx-$BUILDX_PIN.linux-arm64" -o /usr/local/lib/docker/cli-plugins/docker-buildx
  chmod +x /usr/local/lib/docker/cli-plugins/docker-buildx
fi
DOMAIN=$(p DOMAIN)
OPENAI=$(p OPENAI_API_KEY); GROQ=$(p GROQ_API_KEY); FB=$(p FIREBASE_SERVICE_ACCOUNT_JSON); FBP=$(p FIREBASE_PROJECT_ID); SS=$(p SESSION_SECRET)
if { [ -z "$OPENAI" ] && [ -z "$GROQ" ]; } || [ -z "$FB" ] || [ -z "$FBP" ] || [ -z "$SS" ]; then
  echo "EN ATTENTE : renseignez /chati/OPENAI_API_KEY, /chati/FIREBASE_PROJECT_ID, /chati/FIREBASE_SERVICE_ACCOUNT_JSON (SSM)"; exit 3
fi
STATE=$(printf '%s' "$(sha256sum $D/release.tar.gz | cut -d' ' -f1)$OPENAI$GROQ$FB$FBP$SS$DOMAIN" | sha256sum | cut -d' ' -f1)
if [ "$(cat state 2>/dev/null || true)" = "$STATE" ] && [ -n "$(docker compose -f compose.yaml ps -q app 2>/dev/null)" ]; then exit 0; fi
echo "déploiement $(date -u +%FT%TZ)"
rm -rf src && cp -r "$REL" src
umask 077
if [ -n "$OPENAI" ]; then
  PROVIDER="LLM_PROVIDER=openai
OPENAI_API_KEY=$OPENAI
OPENAI_MODEL=${OPENAI_MODEL:-gpt-6-luna}
OBJECTION_RESEARCH=false"
else
  PROVIDER="LLM_PROVIDER=groq
GROQ_API_KEY=$GROQ
GROQ_MODEL=openai/gpt-oss-120b"
fi
cat > app.env <<EOT
$PROVIDER
RETRIEVAL_MODE=hybrid
EMBEDDING_PROVIDER=local
INDEX_DIR=/app/index-local
HF_HUB_OFFLINE=1
WEB_SEARCH_ENABLED=false
BETA_MODE=true
AUTH_MODE=accounts
SESSION_SECRET=$SS
QUOTA_BACKEND=firestore
FIREBASE_PROJECT_ID=$FBP
INVITE_DAILY_LIMIT=5
DAILY_REQUEST_CAP=${DAILY_REQUEST_CAP:-200}
MAX_CONCURRENT_REQUESTS=2
EOT
rm -f firebase.json; printf '%s' "$FB" > firebase.json; chown 1000:1000 firebase.json; chmod 400 firebase.json
if [ -n "$DOMAIN" ]; then
  # Le domaine public sert Chati ; l'adresse sslip.io d'origine y redirige.
  printf '{$DOMAIN} {\n  reverse_proxy app:8080 {\n    flush_interval -1\n  }\n}\n{$HOST} {\n  redir https://{$DOMAIN}{uri} permanent\n}\n' > Caddyfile
else
  printf '{$HOST} {\n  reverse_proxy app:8080 {\n    flush_interval -1\n  }\n}\n' > Caddyfile
fi
cat > compose.yaml <<EOT
services:
  app:
    build: ./src
    image: chati:beta
    init: true
    env_file: ./app.env
    environment:
      GOOGLE_APPLICATION_CREDENTIALS: /run/firebase.json
    volumes:
      - ./firebase.json:/run/firebase.json:ro
    read_only: true
    tmpfs: [/tmp]
    security_opt: [no-new-privileges:true]
    restart: unless-stopped
  caddy:
    image: caddy:2
    ports: ["80:80", "443:443"]
    environment:
      HOST: $HOST
      DOMAIN: ${DOMAIN:-$HOST}
    volumes:
      - ./Caddyfile:/etc/caddy/Caddyfile:ro
      - caddy_data:/data
    depends_on: [app]
    restart: unless-stopped
volumes:
  caddy_data:
EOT
docker compose -f compose.yaml up -d --build --force-recreate
printf '%s' "$STATE" > state
echo "OK : https://${DOMAIN:-$HOST}"
