# Le programme au quotidien · Feuille de route pour 6.2 Sol

## Résultat attendu

Depuis « Le programme au quotidien », une personne choisit un lieu sur une carte de territoire fictif et découvre immédiatement trois propositions qui concernent ce lieu. Elle peut aussi entrer par un moment de la journée ou une étape de la vie. Chaque proposition mène au texte exact et à sa source en une action supplémentaire. On peut explorer l’enfance, le travail ou la retraite dans n’importe quel ordre, sans renseigner son âge ni répondre à un questionnaire.

Point de départ vérifié sur `main` au commit `cabcec5`. Le parcours contient trois lieux avec une question et une mesure chacun. Le corpus contient 1 069 mesures, dont 107 clés, 881 complémentaires et 81 sous-mesures. Le premier jalon public proposé vise **12 lieux, 4 moments, 6 étapes de vie et au moins 80 mesures distinctes**. Ces nombres sont des objectifs éditoriaux de cette feuille de route. Le premier lot technique est volontairement plus petit. La carte est en 2D pour cette livraison.

## 1. Définir les entrées avant de dessiner la carte

Traiter les trois axes comme trois façons indépendantes d’ouvrir une sélection. Une personne qui choisit « À la retraite » voit directement des mesures. Elle n’a pas ensuite à sélectionner une heure et un bâtiment. Garder la carte des lieux comme vue initiale. Les deux autres vues utilisent une frise de boutons, avec les mêmes fiches de lecture.

| Axe | Entrées proposées | Question de classement |
| --- | --- | --- |
| Lieux | Gare, école et cantine, bibliothèque, logement, marché, centre de santé, lieu de travail, campus, crèche, guichet de services publics, équipement sportif, ferme | Que peut-on concrètement comprendre de la proposition en se plaçant ici ? |
| Moments | Début de journée, pause de midi, après-midi, soirée | Quelle action précise de ce moment illustre la mesure ? Par exemple, prendre une correspondance le matin ou déjeuner au Crous à midi. |
| Étapes de vie | Petite enfance, années d’école, études et formation, entrée dans la vie professionnelle, vie active, retraite et avancée en âge | Quelle situation abordée par le texte éclaire cette étape ? Les études ou la formation peuvent aussi concerner des adultes. |

Distinguer « école et cantine » du restaurant universitaire, « marché » de la production à la ferme, et « centre de santé » de la santé au travail. Le logement, le handicap et l’aide à un proche peuvent traverser plusieurs étapes. Conserver les identifiants existants `gare`, `cantine` et `bibliotheque`, y compris si le libellé visible de la cantine s’élargit.

## 2. Constituer la sélection éditoriale

1. **Inventorier.** Joindre `rag/data/programme/mesures.jsonl` et `app/data/annotations.jsonl` par `id`. Travailler avec l’identifiant du corpus applicatif, distinct du `scraper_id`. Pour chaque entrée, chercher d’abord par chapitre, thème et vocabulaire concret, puis lire les mesures voisines et les éventuels parents. Les annotations servent au repérage. Par exemple, une mesure de transports collectifs peut convenir à la gare même sans étiquette de public.
2. **Préparer une grille de travail.** Une ligne par association candidate avec axe, zone, ID, objet concret, justification du lien, contraintes du texte, rang proposé et décision (retenue, complément, écartée). Une même mesure peut figurer dans plusieurs zones avec un motif distinct. Utiliser cette grille pendant la sélection puis reporter les choix dans un seul catalogue versionné.
3. **Choisir les trois principales.** Privilégier dans cet ordre le lien direct avec la situation, la précision de ce que propose le texte, puis la diversité des sujets déjà visibles dans la zone. La catégorie officielle « mesure clé » peut départager deux choix aussi pertinents. L’ordre éditorial d’une zone et la catégorie officielle restent deux champs distincts. Relire le parent d’une sous-mesure pour conserver ses conditions.
4. **Ajouter les compléments.** Viser 3 à 6 compléments par lieu et 2 à 5 par moment ou étape. Éviter de compter deux fois une même idée via un parent et son détail. Garder chaque ID une seule fois dans une zone. Si un lieu manque de matière, réviser son périmètre avant de compléter avec des propositions indirectes.
5. **Relire le sens.** Formuler les questions comme des situations. Pour les aperçus, utiliser `phrase(m)`, qui choisit le résumé existant ou le texte canonique. Vérifier montants, bénéficiaires, conditions, territoire et temporalité. « À midi » est un contexte de découverte, jamais une condition ajoutée à une proposition. Ne pas promettre un résultat personnel ou une date d’entrée en vigueur.
6. **Mesurer la couverture.** Produire à la fin de chaque lot un bilan avec principales et compléments par zone, nombre d’IDs uniques par axe et au total, thèmes couverts et IDs très répétés. Compter une seule fois, dans les 80, la mesure visible à la fois au campus et à la pause de midi. Relire ensemble les 22 sélections avant publication. Les mesures hors sélection restent accessibles dans l’explorateur intégral.

### Lot pilote à reprendre du corpus

| Zone | ID déjà vérifié | Usage éditorial proposé |
| --- | --- | --- |
| Gare | `p1c03-ss03-m004`, `p1c03-ss03-m005`, `p1c03-ss03-m002` | Trois principales dans cet ordre. Faire découvrir les guichets et la fréquence, le prix des billets, puis les correspondances entre modes. |
| Gare | `p1c03-ss03-m008` | Complément sur les transports à la demande hors des zones denses. Garder cette précision territoriale. |
| École et cantine | `p4c02-ss02-m001` | Reprendre la question existante sur les autres frais couverts par la proposition de gratuité. |
| Bibliothèque | `p4c03-ss01-m005` | Conserver la distinction entre gratuité dans les bibliothèques et musées, et tarification abordable ou encadrée ailleurs. |
| Campus et pause de midi | `p3c02-ss03-m003` | Exemple d’une même mesure sur le repas au Crous accessible par deux entrées. |
| Études et formation, logement | `p3c02-ss03-m004` | Logements pour étudiants et jeunes travailleurs. Garder les deux publics dans le détail. |
| Crèche et petite enfance | `p3c03-ss04-m001` | Service public de la petite enfance. |
| Centre de santé | `p4c04-ss04-m009` | Centres de santé publics et maisons de santé pluriprofessionnelles. |
| Équipement sportif | `p4c03-ss02-m006` | Accessibilité des équipements et pratiques adaptées. |
| Retraite et avancée en âge | `p3c02-ss04-m003` | Places en EHPAD publics. Compléter la sélection avec d’autres situations, dont la vie à domicile si le corpus le justifie. |

## 3. Organiser les données pour le front

Faire évoluer `app/src/content/quotidien.ts` vers un catalogue typé de zones. Chaque zone porte un `id` stable, un `axe` (lieu, moment ou vie), un libellé, une question d’entrée, une liste ordonnée `principales` et une liste ordonnée `complements`. Les deux listes contiennent des IDs de mesures. Exemple logique pour la gare : la première ligne du tableau pilote fournit les trois principales, la deuxième le premier complément. L’ordre des zones dans chaque axe définit aussi l’ordre de lecture au clavier.

Séparer la composition visuelle du catalogue dans `app/src/content/carteQuotidien.ts` : associer seulement les lieux à un repère de la scène (coordonnées en pourcentage, icône, position de libellé si nécessaire). Une modification de dessin doit pouvoir déplacer le repère sans modifier les mesures ni son URL.

Résoudre les IDs avec `mesure(id)` dans `app/src/lib/programme.ts`. Utiliser `MeasureQuote` de `app/src/components/common.tsx` pour le texte exact, le chapitre et le lien source. Le fichier `app/src/data/programme.json` est généré par `app/scripts/build-data.mjs`. Toute association spécifique à la carte appartient au catalogue. Les tags, le classement de « Je joue » et le corpus partagé ont leurs propres usages.

## 4. Construire l’interaction et la navigation

- **Entrée.** Sur `#quotidien`, afficher le titre, les trois choix « Lieux », « Moments », « Étapes de vie » et la carte. Dessiner un territoire schématique avec quelques repères lisibles (voie ferrée, place du village, parcelles agricoles). Rendre les lieux activables par des liens HTML nommés posés sur le dessin. Garder l’illustration décorative hors de l’arbre d’accessibilité.
- **Sélection.** Au clic sur « Gare », signaler le lieu actif et afficher « À la gare », la question d’entrée et les trois principales avec leur aperçu. Chaque « Lire la mesure » ouvre la citation et sa source sur place. Un bouton « Voir les N autres mesures » développe les compléments. Calculer N sur le catalogue. Si l’aperçu reprend déjà le texte exact, afficher directement la citation sourcée.
- **Disposition.** Sur grand écran, réserver une colonne à la carte et une à la fiche. Sur petit écran, proposer par défaut une liste de lieux avec accès à la carte, puis afficher la fiche en pleine largeur. « Revenir aux lieux » ramène à la sélection. Carte et liste ouvrent la même fiche. Le visiteur peut passer aux moments, aux étapes de vie ou à « Parcourir toutes les mesures » depuis ce parcours.
- **Adresses.** Conserver `#quotidien` comme entrée. Prévoir `#quotidien/lieux/gare`, `#quotidien/moments/midi` et `#quotidien/vie/retraite` ainsi que leurs vues d’ensemble sans dernier segment. Dans `app/src/App.tsx`, étendre la lecture du hash pour transmettre axe et zone à l’écran. Déduire la sélection de l’URL. Au changement d’axe, ouvrir sa vue d’ensemble. Un ID inconnu revient à l’axe valide et un axe inconnu à la carte. Vérifier ouverture directe, rechargement, précédent et suivant.
- **Clavier et tactile.** Donner un nom lisible à chaque repère et à chaque lien source. Prévoir des cibles d’environ 44 px, un focus visible et une forme ou un libellé en plus de la couleur pour le lieu actif. À l’ouverture, placer le focus au titre de la fiche. Au retour, le replacer sur le lien d’origine, dans la carte ou la liste. À 320 px, utiliser la liste si les repères ne peuvent pas être activés séparément. Éviter toute interaction qui exige survol, glisser-déposer ou zoom.
- **Fichiers.** Garder l’orchestration dans `app/src/screens/Quotidien.tsx`. Extraire la scène dans `app/src/components/CarteQuotidien.tsx` et la fiche commune aux trois axes dans `app/src/components/FicheZoneQuotidien.tsx`. Étendre `app/src/styles/quotidien.css` avec les jetons existants. Ajuster la phrase de la carte d’accueil dans `Home.tsx` pour annoncer les nouveaux modes de découverte. Conserver les deux accès principaux ainsi que « Je milite » en pied de page.

## 5. Ordre de réalisation et recette

| Lot | Travail à livrer | Critère de sortie |
| --- | --- | --- |
| A · Pilote éditorial | Migrer les trois lieux existants, compléter leurs sélections, ajouter un moment et une étape. Essayer une mesure commune à deux axes. | Chaque zone pilote présente trois principales ordonnées, avec texte exact accessible et lien correct. Les trois IDs de mesures de la première version sont toujours présents dans leurs lieux. |
| B · Parcours complet sur le pilote | Implémenter catalogue, navigation par hash, carte simple, liste mobile, frises et fiche commune. | De l’accueil à la première proposition en deux activations pour un lieu. Un lien direct vers la gare fonctionne après rechargement sous le sous-chemin `/popol/`. |
| C · Extension éditoriale et visuelle | Compléter les 22 zones, vérifier les associations et répartir les 12 repères sur le dessin définitif. | Au moins 80 IDs distincts, trois principales par zone, compléments pertinents, aucun repère orphelin. Relever les éventuels manques dans le bilan du lot. |
| D · Validation | Étendre `app/src/content/quotidien.test.ts` et tester le décodage des routes. Depuis `app/`, exécuter `npm test` puis `npm run build`. Vérifier en navigateur à 320, 768 et 1280 px. | Tests verts, build réussi, aucune superposition bloquante ou barre horizontale. « Je joue », « Je milite », l’explorateur et les mentions restent joignables. |

**Contrôles automatisés.** Vérifier que chaque ID résout une mesure via `hasMesure`, que les IDs de zone sont uniques dans leur axe, que principales et compléments sont distincts dans une zone et que chaque lieu a exactement un repère situé dans la carte. Vérifier la couverture finale d’après les IDs uniques. Tester les trois exemples de liens directs, un ID invalide, l’entrée historique `#quotidien` et les routes des autres écrans. Les seuils définitifs de couverture entrent en vigueur au lot C.

**Scénarios de recette manuelle.** (1) Au clavier, ouvrir Gare, consulter la deuxième proposition et sa source, revenir au repère. (2) Au toucher, ouvrir Pause de midi puis le repas au Crous. Retrouver la même référence depuis Campus. (3) Ouvrir un lien direct vers Retraite, déplier les compléments, changer d’axe, utiliser Précédent. (4) Vérifier une sélection en Outre-mer ou en milieu rural lorsque le texte prévoit ce périmètre, et contrôler que cette restriction reste lisible. (5) Relire au moins une citation par zone avec sa page source.

**Livrable de fin pour Sol.** Joindre au compte rendu le nombre réel de lieux, moments, étapes et mesures distinctes, trois liens directs de démonstration, les résultats des vérifications et les choix éditoriaux encore discutables. Les IDs stables et la fiche partagée permettront de remplacer plus tard le dessin par une scène 3D si cette direction est retenue.
