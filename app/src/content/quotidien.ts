import { Building2, Droplets, Factory, Hospital, Landmark, Wrench, BookOpen, GraduationCap, ShoppingBasket, Tractor, TrainFront, Utensils, type LucideIcon } from 'lucide-react';

export const quartiers = { centre: 'Centre-ville', rives: 'Les Rives' };
export type Quartier = keyof typeof quartiers;
type Scene = { id: string; objet: string; question: string; mesureId: string };
export type Lieu = {
  id: string; titre: string; icon: LucideIcon;
  // Centre horizontal et pied de la façade, en pourcentage du dessin.
  quartier: Quartier; x: number; y: number;
  scenes: [Scene, Scene]; voisins: [string, string];
};

export const LIEUX_DU_QUOTIDIEN: Lieu[] = [
  {
    id: 'gare', titre: 'Gare', icon: TrainFront, quartier: 'centre', x: 15, y: 25,
    scenes: [
      { id: 'guichet', objet: 'Le guichet', question: 'Que propose le programme pour les guichets en gare ?', mesureId: 'p1c03-ss03-m004' },
      { id: 'billet', objet: 'Le billet', question: 'Comment le programme propose-t-il de réduire le prix du train ?', mesureId: 'p1c03-ss03-m005' },
    ], voisins: ['bibliotheque', 'usine'],
  },
  {
    id: 'bibliotheque', titre: 'Bibliothèque', icon: BookOpen, quartier: 'centre', x: 13, y: 54,
    scenes: [
      { id: 'carte', objet: 'La carte de lecteur', question: 'Quels autres lieux le programme propose-t-il de rendre gratuits ?', mesureId: 'p4c03-ss01-m005' },
      { id: 'lecture', objet: 'L’atelier de lecture', question: 'Quelle formation pour les personnes en situation d’illettrisme ?', mesureId: 'p4c02-ss01-m004' },
    ], voisins: ['ecole', 'mairie'],
  },
  {
    id: 'ferme', titre: 'Ferme', icon: Tractor, quartier: 'centre', x: 36, y: 25,
    scenes: [
      { id: 'recolte', objet: 'La récolte', question: 'Comment garantir un revenu aux producteurs qui vendent leur récolte ?', mesureId: 'p1c03-ss08-m002' },
      { id: 'terres', objet: 'Les terres', question: 'Comment faciliter la création de nouvelles exploitations ?', mesureId: 'p1c03-ss08-m005' },
    ], voisins: ['marche', 'cantine'],
  },
  {
    id: 'ecole', titre: 'École', icon: GraduationCap, quartier: 'centre', x: 12, y: 80,
    scenes: [
      { id: 'classe', objet: 'La classe', question: 'Combien d’élèves par classe le programme vise-t-il ?', mesureId: 'p4c02-ss02-m003' },
      { id: 'absence', objet: 'Le mot d’absence', question: 'Que prévoit le programme quand un professeur est absent ?', mesureId: 'p4c02-ss02-m004' },
    ], voisins: ['cantine', 'bibliotheque'],
  },
  {
    id: 'marche', titre: 'Marché', icon: ShoppingBasket, quartier: 'centre', x: 35, y: 57,
    scenes: [
      { id: 'panier', objet: 'Le panier', question: 'Quels prix le programme propose-t-il d’encadrer ?', mesureId: 'p2c02-ss01-m001' },
      { id: 'cagette', objet: 'La cagette', question: 'Pourquoi développer les circuits courts ?', mesureId: 'p1c03-ss08-m009' },
    ], voisins: ['ferme', 'gare'],
  },
  {
    id: 'cantine', titre: 'Cantine', icon: Utensils, quartier: 'centre', x: 35, y: 81,
    scenes: [
      { id: 'facture', objet: 'La facture', question: 'En plus du repas, quels frais scolaires sont concernés ?', mesureId: 'p4c02-ss02-m001' },
      { id: 'menu', objet: 'Le menu', question: 'Quelle option serait proposée chaque jour à la cantine ?', mesureId: 'p4c04-ss03-m008' },
    ], voisins: ['ferme', 'ecole'],
  },
  {
    id: 'usine', titre: 'Usine', icon: Factory, quartier: 'rives', x: 88, y: 26,
    scenes: [
      { id: 'horaires', objet: 'Le planning', question: 'Quelle durée de travail le programme propose-t-il pour la semaine ?', mesureId: 'p3c01-ss04-m001' },
      { id: 'reprise', objet: 'La reprise', question: 'Comment les salariés pourraient-ils reprendre leur entreprise ?', mesureId: 'p2c01-ss03-m001' },
    ], voisins: ['atelier', 'gare'],
  },
  {
    id: 'mairie', titre: 'Mairie', icon: Landmark, quartier: 'rives', x: 64, y: 55,
    scenes: [
      { id: 'signatures', objet: 'La pétition', question: 'Que pourraient proposer les citoyens en réunissant des signatures ?', mesureId: 'p5c01-ss01-m001' },
      { id: 'guichet', objet: 'Le formulaire', question: 'Pourrait-on encore faire ses démarches sans Internet ?', mesureId: 'p4c07-ss01-m005' },
    ], voisins: ['eau', 'bibliotheque'],
  },
  {
    id: 'eau', titre: 'Château d’eau', icon: Droplets, quartier: 'rives', x: 65, y: 25,
    scenes: [
      { id: 'robinet', objet: 'Le robinet', question: 'Comment garantir l’accès à l’eau en cas de coupure ?', mesureId: 'p4c01-ss02-m007' },
      { id: 'riviere', objet: 'La rivière', question: 'Comment limiter les prélèvements d’eau dans la nature ?', mesureId: 'p4c01-ss02-m001' },
    ], voisins: ['ferme', 'immeuble'],
  },
  {
    id: 'atelier', titre: 'Atelier', icon: Wrench, quartier: 'rives', x: 88, y: 55,
    scenes: [
      { id: 'paie', objet: 'La fiche de paie', question: 'À quel montant le programme propose-t-il de porter le SMIC ?', mesureId: 'p2c02-ss03-m001' },
      { id: 'facture', objet: 'La facture', question: 'Que prévoit le programme si un grand groupe paie un artisan en retard ?', mesureId: 'p2c03-ss05-m001' },
    ], voisins: ['usine', 'immeuble'],
  },
  {
    id: 'immeuble', titre: 'Immeuble', icon: Building2, quartier: 'rives', x: 63, y: 83,
    scenes: [
      { id: 'isolation', objet: 'La fenêtre', question: 'Combien de logements seraient isolés chaque année ?', mesureId: 'p1c03-ss05-m001' },
      { id: 'loyer', objet: 'Le bail', question: 'Que propose le programme pour encadrer les loyers ?', mesureId: 'p5c03-ss04-m005' },
    ], voisins: ['mairie', 'hopital'],
  },
  {
    id: 'hopital', titre: 'Hôpital', icon: Hospital, quartier: 'rives', x: 87, y: 82,
    scenes: [
      { id: 'urgences', objet: 'Les urgences', question: 'Quels services de proximité le programme propose-t-il de rouvrir ?', mesureId: 'p4c04-ss04-m005' },
      { id: 'equipe', objet: 'La relève', question: 'Quels recrutements sont prévus pour renforcer les équipes de soins ?', mesureId: 'p4c04-ss04-m006' },
    ], voisins: ['eau', 'ecole'],
  },
];
