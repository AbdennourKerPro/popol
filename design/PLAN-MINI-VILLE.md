# Le programme au quotidien · Une ville à feuilleter

Plan de conception pour `#quotidien` · Proposition avant réalisation

**Une ville libre à parcourir, 5 quartiers, 50 lieux, 100 scènes de vie.** On peut entrer directement dans chaque lieu. Deux scènes par adresse donnent une raison d’y revenir. La priorité est la diversité des situations vécues. Les chiffres décrivent la cible de conception, les textes des scènes restent à valider avec les mesures.

## La première minute

Sur l’accueil, garder « Le programme au quotidien ». Proposer « Des quais de la gare à la cour de l’école, où veux-tu t’arrêter ? » puis **Explorer la ville**.

Le plan s’ouvre sur le marché. Derrière les étals, on voit l’horloge de la gare, une rue qui monte vers l’école et le pont qui mène aux champs. Les enseignes de ces lieux sont lisibles. Un bus s’arrête devant la halle. Le visiteur touche la cantine au bout de la cour ou la choisit dans **Tous les lieux**.

Dans la cantine, deux objets donnent le choix entre **la facture** et **le menu**. En ouvrant le menu, on découvre la proposition sur l’origine des produits et l’option végétarienne. « D’où viennent les légumes ? » permet de rejoindre la ferme. « Revenir au plan » restitue la cour à la même échelle. On peut tout aussi bien partir à la gare. Aucun ordre imposé, aucun lieu verrouillé.

## Dessiner une ville que l’on reconnaît

Une ville fictive de bord de fleuve, entre coteaux agricoles et estuaire. Vue oblique en 2,5 D, toits visibles, façades de trois quarts, rues assez larges pour différencier deux entrées. Les quartiers se touchent. La voie ferrée, le fleuve et une ligne de bus donnent des repères continus.

```text
        FORÊT     FERME                         OBSERVATOIRE
           Les Rives ─── pont haut ───────── La Colline
                ╲            ╲              campus │
                 eau          marché ─── bibliothèque
    ~~~ fleuve ~~~ pont ── Centre des Halles ───── école
                   │         gare ════════ Les Jardins
                 port        │                 hôpital
                    ╲── Les Ateliers ─── bus ────┘
                          usine
```

Schéma de proximité. Les Rives longent tout le bord ouest. La voie ferrée dessert aussi le port. Le bus relie gare, école, hôpital, campus et ateliers. Une passerelle raccourcit le trajet ferme–marché. Chaque quartier a un repère de silhouette reconnaissable à petite échelle.

- **Trait et matière.** S’inspirer de la planche imprimée du dépôt. Papier crème, contours charbon, ombres en aplats violet pâle, violet franc pour les entrées actives, rouge pour une ponctuation ou un détail d’horloge. Public Sans pour les enseignes, Gowun Batang pour les extraits. Réserver les six couleurs du programme aux repères de partie.
- **Échelle.** Vue générale avec cinq noms de quartiers et leurs silhouettes. À l’échelle de la rue, afficher les enseignes proches sans collision. À l’ouverture d’un lieu, montrer une petite scène en coupe, par exemple le comptoir de la cantine et son ardoise. Le bâtiment entier reste cliquable, même sans enseigne.
- **Vie de rue.** Dessiner une livraison de cagettes, un parent avec une poussette, une personne en fauteuil sur le quai, une équipe qui change de poste. Varier âges, métiers, familles et mobilités. Un train arrive ponctuellement, les pages d’un journal se soulèvent au passage du bus. Prévoir une version immobile complète. Aucune information ne dépend d’une animation.
- **Repérage.** Même petite plaque violette à chaque entrée interactive. Façades décoratives sans plaque. Au survol ou au focus, souligner le nom et éclairer la façade. Au toucher, ouvrir immédiatement. Aucun personnage à piloter.

## Atlas des 50 adresses

Chaque colonne de scène décrit une action qui donnera lieu à une question. Les étoiles indiquent les douze adresses du premier parcours public. Les identifiants relient ce plan à [la répartition du corpus](MINI-VILLE-CORPUS.md). Les dix adresses supplémentaires puisent dans les mêmes sous-sections que leurs voisines.

### Centre des Halles · la grande horloge

| Adresse | Première scène | Deuxième scène |
|---|---|---|
| ★ Gare · gare | Chercher un guichet ouvert | Comparer les prix d’un billet |
| ★ Marché · marche | Faire ses courses avec un budget serré | Demander au maraîcher comment il vend en circuit court |
| ★ Mairie · mairie | Proposer un référendum | Faire une démarche sans Internet |
| ★ Bibliothèque · bibliotheque | Prendre une carte de lecteur | Participer à un atelier de lecture |
| Place publique · place | Retrouver des voisins sur un banc | Assister à un débat sur la Constitution |
| Musée · musee | Préparer une sortie en famille | Visiter une exposition sur la mémoire de l’esclavage |
| Rédaction · journal | Chercher à qui appartient le journal | Écouter un débat sur les alliances internationales |
| Maison des associations · association | Monter une coopérative | Organiser une permanence contre les discriminations |
| Cinéma · cinema | Acheter deux places | Découvrir comment un film est financé |
| Arrêt de bus · bus | Rater la dernière correspondance | Réserver un transport en zone peu dense |

### Les Jardins · la cour aux deux préaux

| Adresse | Première scène | Deuxième scène |
|---|---|---|
| ★ Immeuble · immeuble | Sentir un courant d’air sous la fenêtre | Signer un bail |
| ★ École · ecole | Compter les élèves à la rentrée | Attendre un remplacement |
| ★ Cantine · cantine | Lire la facture de rentrée | Choisir le menu du jour |
| ★ Hôpital · hopital | Arriver aux urgences | Prendre la relève dans un service |
| Crèche · creche | Chercher une place | Rencontrer l’équipe de la petite enfance |
| Stade · stade | Payer une licence | Rejoindre l’association sportive du collège |
| Résidence seniors · residence | Préparer une aide à domicile | Rendre visite à un proche en établissement |
| Centre de santé · sante | Chercher un rendez-vous en santé mentale | Consulter pour une contraception |
| Pharmacie · pharmacie | Présenter une ordonnance | Demander comment sont produits les médicaments |
| Centre d’hébergement · hebergement | Chercher un toit pour ce soir | Préparer l’accès à un logement durable |

### Les Ateliers · les toits en dents de scie

| Adresse | Première scène | Deuxième scène |
|---|---|---|
| ★ Usine · usine | Changer d’équipe après le poste de nuit | Envisager une reprise par les salariés |
| ★ Atelier de réparation · atelier | Lire sa fiche de paie | Attendre le règlement d’une facture client |
| Chantier · chantier | Signaler un risque au travail | Apprendre à isoler une façade |
| Recyclerie · recyclerie | Faire réparer un grille-pain | Donner une armoire |
| Agence pour l’emploi · emploi | Vérifier ses droits après un CDD | Reprendre une formation |
| Banque · banque | Financer une petite entreprise | Demander où va son épargne |
| Centre des finances · impots | Remplir sa déclaration | Comprendre les tranches de l’impôt |
| Caisse de Sécurité sociale · securite | Lire un décompte de soins | Préparer son départ à la retraite |
| Maison des syndicats · syndicat | Discuter du temps partiel imposé | Comparer les salaires à poste égal |
| Dépôt ferroviaire · fret | Charger un wagon de marchandises | Suivre une livraison du port à l’usine |

### Les Rives · le pont et les grues du port

| Adresse | Première scène | Deuxième scène |
|---|---|---|
| ★ Ferme · ferme | Livrer la cantine | Installer une nouvelle exploitation |
| ★ Château d’eau · eau | Ouvrir le robinet pendant une coupure | Suivre les prélèvements dans la rivière |
| Forêt · foret | Longer une parcelle déboisée | Observer la biodiversité avec une classe |
| Pont · pont | Repérer la dernière marque de crue | Signaler une pollution en aval |
| Parc énergétique · energie | Visiter une installation solaire | Regarder le chantier éolien en mer |
| Caserne de secours · secours | Participer à un exercice d’inondation | Découvrir l’engagement citoyen écologique |
| Port · port | Suivre la provenance d’une cargaison | Embarquer avec des chercheurs marins |
| Maison des Outre-mer · outremer | Écouter un témoignage sur l’accès à l’eau | Consulter un dossier sur les services publics |
| Piste cyclable · velo | Aller à l’école à vélo | Rejoindre le train avec son vélo |
| Élevage · elevage | Visiter les bâtiments d’élevage | Interroger les pratiques de bien-être animal |

### La Colline · le dôme de l’observatoire

| Adresse | Première scène | Deuxième scène |
|---|---|---|
| Campus · campus | Déposer un dossier après le bac | Chercher une aide pour vivre en autonomie |
| Université · universite | Financer un projet de recherche | Préparer un échange en Méditerranée |
| Espace numérique · numerique | Se connecter avec un petit budget | Participer à un atelier sur l’IA |
| Observatoire · observatoire | Suivre une mission scientifique | Débattre de la propriété des ressources spatiales |
| Palais de justice · justice | Chercher une aide juridique | S’informer sur les contrôles d’identité |
| Maison des droits · droits | Demander un accompagnement face à une discrimination | S’informer sur l’autonomie financière et le handicap |
| Maison de l’Europe · europe | Suivre un débat sur les services publics | Examiner les règles budgétaires européennes |
| Maison du monde · monde | Découvrir un projet de coopération | Assister à une simulation de l’ONU |
| Lycée professionnel · lycee | Choisir une filière | Demander une réorientation |
| Salle de concert · concert | Acheter un billet | Rencontrer une intermittente après le spectacle |

## Passer d’une scène à une mesure

**Un objet, une question, un extrait visible.** La question est disponible en texte en plus de l’objet dessiné. Ouvrir la première scène par défaut. Montrer le texte exact avec son chapitre, sa sous-section et son lien source. Pour un texte long, afficher le résumé déjà validé si disponible, suivi de « Lire le texte du programme ». Conserver les conditions et le public concernés. Distinguer une proposition du programme d’un droit en vigueur.

| Objet | Question proposée | Référence dans l’application |
|---|---|---|
| Guichet | Que propose le programme pour les guichets en gare ? | p1c03-ss03-m004 |
| Billet | Comment le prix du train serait-il fixé ? | p1c03-ss03-m005 |
| Facture | En plus du repas, quels frais scolaires sont concernés ? | p4c02-ss02-m001 |
| Ardoise | Quelle option serait proposée chaque jour à la cantine ? | p4c04-ss03-m008 |
| Carte de lecteur | Quels autres lieux le programme propose-t-il de rendre gratuits ? | p4c03-ss01-m005 |
| Formulaire papier | Pourrait-on encore faire ses démarches au guichet ? | p4c07-ss01-m005 |

En bas de fiche, proposer au maximum deux suites motivées. Depuis la bibliothèque, « Et le prix d’une place de cinéma ? » mène au cinéma et « Où apprendre à lire à l’âge adulte ? » ouvre l’autre scène. Depuis la gare, « Comment rentrer au village ? » rejoint l’arrêt de bus. Garder « Toutes les mesures » accessible via l’explorateur.

Pour les sujets nationaux et internationaux, indiquer le support de découverte, par exemple un débat public ou une exposition. Ne pas attribuer une décision nationale à la mairie. Pour les Outre-mer, préciser les territoires concernés d’après le texte et répartir les questions entre plusieurs lieux. Ne pas inventer de témoignage. Si le lien entre une scène et une mesure est faible, réécrire la scène ou la retirer.

## Commandes et états

- **Ordinateur.** Carte au centre, recherche et « Tous les lieux » en haut, zoom et « Vue d’ensemble » sur le bord. La fiche latérale occupe environ un tiers de l’écran. Recentrer le bâtiment dans l’espace restant. Fermer avec Échap ou la croix.
- **Téléphone.** Démarrer à hauteur de rue avec trois à cinq choix lisibles. Un doigt déplace la carte dans son cadre. Garder une zone de page pour défiler. Proposer des boutons de zoom et un sélecteur de quartier. La fiche remonte du bas, s’agrandit par bouton et se ferme sans geste obligatoire. Cibles de 44 px minimum.
- **Accès direct.** « Tous les lieux » ouvre une liste par quartier avec recherche sur noms, thèmes et mots des scènes. « Loyer » mène à l’immeuble, « facture » à plusieurs scènes. Si aucun résultat, proposer d’effacer le filtre ou d’ouvrir l’explorateur. Même contenu et mêmes liens au clavier et au lecteur d’écran. Le dessin est décoratif pour les technologies d’assistance.
- **Retour.** Conserver position, zoom, filtre et focus. Le retour navigateur referme d’abord la fiche ouverte depuis la carte. Un lien partagé ouvre directement la bonne scène avec une commande « Voir sur le plan ». Si le lieu est inconnu, afficher la liste. Si l’illustration échoue, garder les entrées textuelles disponibles.

## Construction proposée

1. **Maquette de rue.** Dessiner un seul morceau continu avec gare, marché, école, cantine, bibliothèque et ferme. Tester en couleurs de la charte à 360 et 1 440 px. Vérifier qu’une personne comprend où toucher, trouve la cantine puis rejoint la ferme et revient sans explication.
2. **Première version publique.** Ouvrir les 12 lieux étoilés et leurs 24 scènes. Recadrer la ville sur les zones disponibles. Garder les trois questions actuelles et leurs identifiants. Tester le chemin par carte, par recherche, au clavier et en lien direct. Aucun bâtiment signalé ne doit être vide.
3. **Étendre par promenades.** Ajouter 18 lieux pour atteindre 30, en priorité les correspondances suggérées par les scènes existantes, puis 20 pour atteindre 50. Chaque livraison inclut les scènes, les illustrations, les sources et les retours sur le plan. Tester que deux personnes peuvent suivre des itinéraires très différents sans rencontrer de fiche répétitive.
4. **Journée, plus tard.** Réutiliser les identifiants de scènes dans une séquence indépendante, par exemple train du matin, déjeuner, relève à l’hôpital, spectacle du soir. Prévoir plusieurs rythmes de vie, dont le travail de nuit. Aucun horaire ni contrôle temporel dans la première version.

### Décisions techniques à prendre au moment de réaliser

- Partir de [Quotidien.tsx](../app/src/screens/Quotidien.tsx) et [quotidien.ts](../app/src/content/quotidien.ts). Conserver le point d’entrée et étendre la lecture du fragment dans [App.tsx](../app/src/App.tsx) pour accepter par exemple `#quotidien/cantine/menu`. Aujourd’hui seuls les fragments exacts sont reconnus.
- Privilégier un plan SVG découpé par quartier sur un repère commun et des boutons HTML positionnés sur les façades. Charger d’abord le plan léger, puis les détails proches et les intérieurs à la demande. Tester le panoramique sur un téléphone peu puissant avant de dessiner les 50 façades.
- Séparer la géographie (quartier, coordonnées, silhouette, voisins), les lieux (nom, alias, scènes) et les scènes (objet, question, références, suites). Mutualiser la fiche entre plan et liste. Réutiliser [mesure et hasMesure](../app/src/lib/programme.ts) et [MeasureQuote](../app/src/components/common.tsx). Éviter les copies du texte source.
- À chaque mise à jour des données, contrôler identifiants, références, contexte des sous-mesures, liens entre scènes et absence de lieux isolés. Compter séparément lieux, scènes et mesures distinctes. Les 1 069 entrées du corpus restent consultables dans l’explorateur. La [grille de relecture](MINI-VILLE-CORPUS.md) répartit les 111 sous-sections entre 40 adresses de référence. Elle ne vaut pas validation des 100 scènes.
