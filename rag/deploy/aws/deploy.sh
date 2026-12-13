#!/bin/bash
# Déploiement sur l'instance EC2 (lancé toutes les 3 minutes par chati-deploy.timer via /opt/chati/run.sh,
# qui extrait la dernière archive dans /opt/chati/rel). Idempotent : attend les secrets SSM, puis
# construit et (re)démarre quand l'archive, un secret ou les conteneurs ont changé.
# Secrets SSM (SecureString, /chati/...) : OPENAI_API_KEY (ou GROQ_API_KEY), FIREBASE_PROJECT_ID,
# FIREBASE_SERVICE_ACCOUNT_JSON, SESSION_SECRET.
set -euo pipefail
R=${AWS_REGION:-eu-north-1}; D=/opt/chati; REL=$D/rel; cd $D
HOST=$(cat $D/host)
p() { aws ssm get-parameter --region "$R" --name "/chati/$1" --with-decryption --query Parameter.Value --output text 2>/dev/null || true; }
OPENAI=$(p OPENAI_API_KEY); GROQ=$(p GROQ_API_KEY); FB=$(p FIREBASE_SERVICE_ACCOUNT_JSON); FBP=$(p FIREBASE_PROJECT_ID); SS=$(p SESSION_SECRET)
if { [ -z "$OPENAI" ] && [ -z "$GROQ" ]; } || [ -z "$FB" ] || [ -z "$FBP" ] || [ -z "$SS" ]; then
  echo "EN ATTENTE : renseignez /chati/OPENAI_API_KEY, /chati/FIREBASE_PROJECT_ID, /chati/FIREBASE_SERVICE_ACCOUNT_JSON (SSM)"; exit 3
fi
STATE=$(printf '%s' "$(sha256sum $D/release.tar.gz | cut -d' ' -f1)$OPENAI$GROQ$FB$FBP$SS" | sha256sum | cut -d' ' -f1)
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
printf '{$HOST} {\n  reverse_proxy app:8080 {\n    flush_interval -1\n  }\n}\n' > Caddyfile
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
echo "OK : https://$HOST"
