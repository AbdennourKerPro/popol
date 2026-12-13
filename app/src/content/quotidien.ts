import { Building2, Droplets, Factory, Hospital, Landmark, Wrench, BookOpen, GraduationCap, ShoppingBasket, Tractor, TrainFront, Utensils, type LucideIcon } from 'lucide-react';

export const quartiers = { centre: 'Centre-ville', rives: 'Les Rives' };
export type Quartier = keyof typeof quartiers;
type Scene = { id: string; objet: string; intitule: string; question: string; mesureId: string };
export type Lieu = {
  id: string; titre: string; icon: LucideIcon;
  // Centre horizontal et pied de la façade, en pourcentage du dessin.
  quartier: Quartier; x: number; y: number;
  scenes: [Scene, ...Scene[]]; voisins: [string, string];
};

export const LIEUX_DU_QUOTIDIEN: Lieu[] = [
  {
    id: 'gare', titre: 'Gare', icon: TrainFront, quartier: 'centre', x: 15, y: 25,
    scenes: [
      { id: 'guichet', objet: 'Le guichet', intitule: 'Maintenir les lignes et les guichets', question: 'Que propose le programme pour les guichets en gare ?', mesureId: 'p1c03-ss03-m004' },
      { id: 'billet', objet: 'Le billet', intitule: 'Réduire le prix des billets', question: 'Comment le programme propose-t-il de réduire le prix du train ?', mesureId: 'p1c03-ss03-m005' },
      { id: 'correspondance', objet: 'La correspondance', intitule: 'Relier le train, le bus et le vélo', question: 'Comment mieux relier trains, bus et vélos ?', mesureId: 'p1c03-ss03-m002' },
      { id: 'velo', objet: 'Le vélo', intitule: 'Rétablir le plan Vélo', question: 'Que prévoit le programme pour sécuriser les trajets à vélo ?', mesureId: 'p1c03-ss03-m010' },
      { id: 'fret', objet: 'Le train de fret', intitule: 'Développer le fret ferroviaire', question: 'Comment transporter davantage de marchandises par le rail ?', mesureId: 'p1c03-ss03-m007' },
      { id: 'navette', objet: 'La navette', intitule: 'Étendre le transport à la demande', question: 'Quelle solution pour rejoindre un village peu desservi ?', mesureId: 'p1c03-ss03-m008' },
    ], voisins: ['bibliotheque', 'usine'],
  },
  {
    id: 'bibliotheque', titre: 'Bibliothèque', icon: BookOpen, quartier: 'centre', x: 13, y: 54,
    scenes: [
      { id: 'carte', objet: 'La carte de lecteur', intitule: 'Rendre les musées et bibliothèques gratuits', question: 'Quels autres lieux le programme propose-t-il de rendre gratuits ?', mesureId: 'p4c03-ss01-m005' },
      { id: 'lecture', objet: 'L’atelier de lecture', intitule: 'Proposer une formation gratuite à la lecture', question: 'Quelle formation pour les personnes en situation d’illettrisme ?', mesureId: 'p4c02-ss01-m004' },
      { id: 'edition', objet: 'Les éditeurs', intitule: 'Soutenir l’édition indépendante', question: 'Comment soutenir la diversité des livres publiés ?', mesureId: 'p4c03-ss01-m007' },
      { id: 'francais', objet: 'Le cours de français', intitule: 'Développer les cours de français', question: 'Quels cours de langue et d’alphabétisation développer ?', mesureId: 'p4c02-ss01-m002' },
      { id: 'numerique', objet: 'L’aide numérique', intitule: 'Accompagner les difficultés numériques', question: 'Quel accompagnement pour les personnes en difficulté avec le numérique ?', mesureId: 'p4c02-ss01-m003' },
      { id: 'internet', objet: 'L’accès Internet', intitule: 'Garantir un accès minimal gratuit à Internet', question: 'Quel accès gratuit à Internet le programme propose-t-il ?', mesureId: 'p4c07-ss01-m001' },
    ], voisins: ['ecole', 'mairie'],
  },
  {
    id: 'ferme', titre: 'Ferme', icon: Tractor, quartier: 'centre', x: 36, y: 25,
    scenes: [
      { id: 'recolte', objet: 'La récolte', intitule: 'Fixer des prix planchers pour les producteurs', question: 'Comment garantir un revenu aux producteurs qui vendent leur récolte ?', mesureId: 'p1c03-ss08-m002' },
      { id: 'terres', objet: 'Les terres', intitule: 'Faciliter la création de fermes', question: 'Comment faciliter la création de nouvelles exploitations ?', mesureId: 'p1c03-ss08-m005' },
      { id: 'emploi', objet: 'Les emplois', intitule: 'Créer 500 000 emplois agricoles', question: 'Combien d’emplois agricoles le programme vise-t-il à créer ?', mesureId: 'p1c03-ss08-m001' },
      { id: 'retraite', objet: 'La retraite', intitule: 'Revoir les retraites agricoles', question: 'Que propose le programme pour les retraites agricoles ?', mesureId: 'p1c03-ss08-m003' },
      { id: 'aides', objet: 'Les aides agricoles', intitule: 'Réorienter les aides agricoles', question: 'Comment réorienter les aides de la politique agricole commune ?', mesureId: 'p1c03-ss08-m004' },
      { id: 'elevage', objet: 'L’élevage', intitule: 'Interdire les fermes-usines', question: 'Que prévoit le programme pour les fermes-usines ?', mesureId: 'p1c03-ss06-m001' },
    ], voisins: ['marche', 'cantine'],
  },
  {
    id: 'ecole', titre: 'École', icon: GraduationCap, quartier: 'centre', x: 12, y: 80,
    scenes: [
      { id: 'classe', objet: 'La classe', intitule: 'Réduire les effectifs par classe', question: 'Combien d’élèves par classe le programme vise-t-il ?', mesureId: 'p4c02-ss02-m003' },
      { id: 'absence', objet: 'Le mot d’absence', intitule: 'Renforcer les équipes de remplacement', question: 'Que prévoit le programme quand un professeur est absent ?', mesureId: 'p4c02-ss02-m004' },
      { id: 'garderie', objet: 'Après la classe', intitule: 'Créer un service public du périscolaire', question: 'Comment seraient organisées les activités périscolaires ?', mesureId: 'p4c02-ss02-m007' },
      { id: 'ecrans', objet: 'Les écrans', intitule: 'Encadrer les usages numériques', question: 'Quelle place pour le numérique et le droit à la déconnexion à l’école ?', mesureId: 'p4c02-ss02-m013' },
      { id: 'secteur', objet: 'La carte scolaire', intitule: 'Revoir la carte scolaire', question: 'Pourquoi modifier la carte scolaire ?', mesureId: 'p4c02-ss02-m015' },
      { id: 'ecologie', objet: 'L’écologie', intitule: 'Enseigner l’écologie dès la maternelle', question: 'Comment enseigner l’écologie de la maternelle au lycée ?', mesureId: 'p4c02-ss02-m019' },
    ], voisins: ['cantine', 'bibliotheque'],
  },
  {
    id: 'marche', titre: 'Marché', icon: ShoppingBasket, quartier: 'centre', x: 35, y: 57,
    scenes: [
      { id: 'panier', objet: 'Le panier', intitule: 'Encadrer les prix des produits essentiels', question: 'Quels prix le programme propose-t-il d’encadrer ?', mesureId: 'p2c02-ss01-m001' },
      { id: 'cagette', objet: 'La cagette', intitule: 'Développer les circuits courts', question: 'Pourquoi développer les circuits courts ?', mesureId: 'p1c03-ss08-m009' },
      { id: 'saison', objet: 'Fruits et légumes', intitule: 'Bloquer le prix de cinq fruits et légumes', question: 'Quels produits de saison seraient proposés à prix bloqués ?', mesureId: 'p4c04-ss03-m007' },
      { id: 'marges', objet: 'Les marges', intitule: 'Encadrer les marges alimentaires', question: 'Comment limiter l’écart entre le prix de production et le prix en rayon ?', mesureId: 'p1c03-ss08-m008' },
      { id: 'terroir', objet: 'Le terroir', intitule: 'Protéger les produits du terroir', question: 'Comment protéger les produits du terroir ?', mesureId: 'p1c03-ss08-m010' },
      { id: 'carte', objet: 'Le paiement', intitule: 'Plafonner les frais bancaires', question: 'Que propose le programme pour les frais de paiement par carte ?', mesureId: 'p2c03-ss05-m010' },
    ], voisins: ['ferme', 'gare'],
  },
  {
    id: 'cantine', titre: 'Cantine', icon: Utensils, quartier: 'centre', x: 35, y: 81,
    scenes: [
      { id: 'facture', objet: 'La facture', intitule: 'Rendre la cantine gratuite', question: 'En plus du repas, quels frais scolaires sont concernés ?', mesureId: 'p4c02-ss02-m001' },
      { id: 'menu', objet: 'Le menu', intitule: 'Proposer des repas bio et locaux', question: 'Quelle option serait proposée chaque jour à la cantine ?', mesureId: 'p4c04-ss03-m008' },
      { id: 'nutrition', objet: 'La nutrition', intitule: 'Enseigner la nutrition chaque semaine', question: 'À quelle fréquence les élèves apprendraient-ils les bases de la nutrition ?', mesureId: 'p4c04-ss03-m006' },
      { id: 'ingredients', objet: 'Les ingrédients', intitule: 'Interdire les additifs dangereux', question: 'Quels additifs le programme propose-t-il d’interdire ?', mesureId: 'p4c04-ss03-m002' },
      { id: 'recette', objet: 'La recette', intitule: 'Limiter le sel, le sucre et les graisses saturées', question: 'Quelles limites pour le sel, le sucre et les graisses saturées dans les aliments transformés ?', mesureId: 'p4c04-ss03-m003' },
      { id: 'achats', objet: 'Les fournisseurs', intitule: 'Réserver des marchés aux producteurs locaux', question: 'Quelle place pour les productions locales dans les marchés publics ?', mesureId: 'p2c03-ss05-m013' },
    ], voisins: ['ferme', 'ecole'],
  },
  {
    id: 'usine', titre: 'Usine', icon: Factory, quartier: 'rives', x: 88, y: 26,
    scenes: [
      { id: 'horaires', objet: 'Le planning', intitule: 'Rétablir la semaine de 35 heures', question: 'Quelle durée de travail le programme propose-t-il pour la semaine ?', mesureId: 'p3c01-ss04-m001' },
      { id: 'reprise', objet: 'La reprise', intitule: 'Faciliter la reprise par les salariés', question: 'Comment les salariés pourraient-ils reprendre leur entreprise ?', mesureId: 'p2c01-ss03-m001' },
      { id: 'conges', objet: 'Les congés', intitule: 'Ajouter une sixième semaine de congés', question: 'Que propose le programme pour les congés payés ?', mesureId: 'p3c01-ss04-m002' },
      { id: 'securite', objet: 'Les accidents', intitule: 'Viser zéro mort au travail', question: 'Quel objectif fixe le programme pour les décès au travail ?', mesureId: 'p3c01-ss06-m001' },
      { id: 'licenciements', objet: 'Les licenciements', intitule: 'Donner un veto suspensif aux comités d’entreprise', question: 'Quel pouvoir auraient les représentants du personnel face à un plan de licenciement ?', mesureId: 'p2c01-ss03-m002' },
      { id: 'production', objet: 'La production', intitule: 'Relocaliser les productions essentielles', question: 'Quelles productions le programme veut-il relocaliser ?', mesureId: 'p1c02-ss01-m001' },
    ], voisins: ['atelier', 'gare'],
  },
  {
    id: 'mairie', titre: 'Mairie', icon: Landmark, quartier: 'rives', x: 64, y: 55,
    scenes: [
      { id: 'signatures', objet: 'La pétition', intitule: 'Créer le référendum d’initiative citoyenne', question: 'Que pourraient proposer les citoyens en réunissant des signatures ?', mesureId: 'p5c01-ss01-m001' },
      { id: 'guichet', objet: 'Le formulaire', intitule: 'Maintenir les guichets et les formulaires papier', question: 'Pourrait-on encore faire ses démarches sans Internet ?', mesureId: 'p4c07-ss01-m005' },
      { id: 'ruralite', objet: 'Le budget rural', intitule: 'Augmenter le budget des communes rurales', question: 'Quel financement supplémentaire pour les communes rurales ?', mesureId: 'p5c03-ss01-m005' },
      { id: 'secretariat', objet: 'Le secrétariat', intitule: 'Revaloriser le métier de secrétaire de mairie', question: 'Comment améliorer les conditions d’emploi des secrétaires de mairie ?', mesureId: 'p5c03-ss01-m007' },
      { id: 'parite', objet: 'La parité', intitule: 'Instaurer la parité dans les exécutifs locaux', question: 'Comment instaurer la parité à la tête des communes ?', mesureId: 'p5c03-ss01-m008' },
      { id: 'fusion', objet: 'Les communes', intitule: 'Refuser les fusions forcées de communes', question: 'Quelle position le programme prend-il sur les fusions forcées de communes ?', mesureId: 'p5c03-ss01-m004' },
    ], voisins: ['eau', 'bibliotheque'],
  },
  {
    id: 'eau', titre: 'Château d’eau', icon: Droplets, quartier: 'rives', x: 65, y: 25,
    scenes: [
      { id: 'robinet', objet: 'Le robinet', intitule: 'Mettre fin aux coupures illégales', question: 'Comment garantir l’accès à l’eau en cas de coupure ?', mesureId: 'p4c01-ss02-m007' },
      { id: 'riviere', objet: 'La rivière', intitule: 'Limiter les prélèvements d’eau', question: 'Comment limiter les prélèvements d’eau dans la nature ?', mesureId: 'p4c01-ss02-m001' },
      { id: 'tarif', objet: 'La facture', intitule: 'Rendre gratuits les premiers mètres cubes', question: 'Quelle part de la consommation d’eau serait gratuite ?', mesureId: 'p4c01-ss02-m006' },
      { id: 'qualite', objet: 'Les analyses', intitule: 'Surveiller les polluants dans l’eau', question: 'Quels polluants rechercher dans l’eau du robinet ?', mesureId: 'p4c01-ss02-m008' },
      { id: 'regie', objet: 'La régie locale', intitule: 'Confier la gestion à des régies locales', question: 'Qui participerait aux décisions sur la gestion de l’eau ?', mesureId: 'p4c01-ss02-m005' },
      { id: 'reservoir', objet: 'Les réserves', intitule: 'Suspendre les projets de méga-bassines', question: 'Que propose le programme pour les méga-bassines ?', mesureId: 'p4c01-ss02-m009' },
    ], voisins: ['ferme', 'immeuble'],
  },
  {
    id: 'atelier', titre: 'Atelier', icon: Wrench, quartier: 'rives', x: 88, y: 55,
    scenes: [
      { id: 'paie', objet: 'La fiche de paie', intitule: 'Porter le SMIC à 1 700 € net par mois', question: 'À quel montant le programme propose-t-il de porter le SMIC ?', mesureId: 'p2c02-ss03-m001' },
      { id: 'facture', objet: 'La facture', intitule: 'Sanctionner les retards de paiement', question: 'Que prévoit le programme si un grand groupe paie un artisan en retard ?', mesureId: 'p2c03-ss05-m001' },
      { id: 'local', objet: 'Le local', intitule: 'Faciliter l’installation des artisans', question: 'Comment faciliter l’installation des artisans ?', mesureId: 'p2c03-ss05-m006' },
      { id: 'bail', objet: 'Le bail commercial', intitule: 'Ne plus refacturer la taxe foncière au locataire', question: 'Qui paierait la taxe foncière du local commercial ?', mesureId: 'p2c03-ss05-m007' },
      { id: 'energie', objet: 'L’énergie', intitule: 'Encadrer les prix de l’énergie', question: 'Que propose le programme pour les prix de l’énergie des entreprises ?', mesureId: 'p2c03-ss05-m008' },
      { id: 'tresorerie', objet: 'La trésorerie', intitule: 'Faciliter les avances de trésorerie', question: 'Comment une petite entreprise pourrait-elle obtenir une avance de trésorerie ?', mesureId: 'p2c03-ss05-m009' },
    ], voisins: ['usine', 'immeuble'],
  },
  {
    id: 'immeuble', titre: 'Immeuble', icon: Building2, quartier: 'rives', x: 63, y: 83,
    scenes: [
      { id: 'isolation', objet: 'La fenêtre', intitule: 'Isoler au moins 700 000 logements par an', question: 'Combien de logements seraient isolés chaque année ?', mesureId: 'p1c03-ss05-m001' },
      { id: 'loyer', objet: 'Le bail', intitule: 'Geler puis encadrer les loyers', question: 'Que propose le programme pour encadrer les loyers ?', mesureId: 'p5c03-ss04-m005' },
      { id: 'canicule', objet: 'La canicule', intitule: 'Protéger les locataires des fortes chaleurs', question: 'Que pourrait demander un locataire si son logement surchauffe ?', mesureId: 'p1c03-ss05-m004' },
      { id: 'chauffage', objet: 'Le chauffage', intitule: 'Remplacer les chauffages au fioul et au gaz', question: 'Par quoi remplacer les chaudières au fioul et au gaz fossile ?', mesureId: 'p1c03-ss05-m005' },
      { id: 'impayes', objet: 'Les impayés', intitule: 'Créer une garantie universelle des loyers', question: 'Quelle garantie protégerait locataires et propriétaires en cas d’impayé ?', mesureId: 'p5c03-ss04-m003' },
      { id: 'hlm', objet: 'Le logement social', intitule: 'Rétablir les aides au logement social', question: 'Comment financer et entretenir les logements HLM ?', mesureId: 'p5c03-ss04-m010' },
    ], voisins: ['mairie', 'hopital'],
  },
  {
    id: 'hopital', titre: 'Hôpital', icon: Hospital, quartier: 'rives', x: 87, y: 82,
    scenes: [
      { id: 'urgences', objet: 'Les urgences', intitule: 'Rouvrir des urgences et des maternités', question: 'Quels services de proximité le programme propose-t-il de rouvrir ?', mesureId: 'p4c04-ss04-m005' },
      { id: 'equipe', objet: 'La relève', intitule: 'Recruter des professionnels du soin', question: 'Quels recrutements sont prévus pour renforcer les équipes de soins ?', mesureId: 'p4c04-ss04-m006' },
      { id: 'budget', objet: 'Le financement', intitule: 'Sortir de la tarification à l’acte', question: 'Comment le programme propose-t-il de financer les soins à l’hôpital ?', mesureId: 'p4c04-ss04-m003' },
      { id: 'salaires', objet: 'Les salaires', intitule: 'Revaloriser les salaires des soignants', question: 'Que propose le programme pour la rémunération des soignants ?', mesureId: 'p4c04-ss04-m007' },
      { id: 'remboursement', objet: 'Les remboursements', intitule: 'Instaurer le « 100 % Sécu »', question: 'Quels soins seraient remboursés à 100 % ?', mesureId: 'p3c01-ss08-m001' },
      { id: 'formation', objet: 'Les études', intitule: 'Ouvrir plus de places en médecine', question: 'Comment former davantage de médecins ?', mesureId: 'p4c04-ss04-m013' },
    ], voisins: ['eau', 'ecole'],
  },
];
