export const AXES_DU_QUOTIDIEN = {
  lieux: { titre: 'Lieux', retour: 'Revenir aux lieux' },
  moments: { titre: 'Moments', retour: 'Revenir aux moments' },
  vie: { titre: 'Étapes de vie', retour: 'Revenir aux étapes de vie' },
} as const;

export type AxeQuotidien = keyof typeof AXES_DU_QUOTIDIEN;

export type ZoneQuotidien = {
  id: string;
  axe: AxeQuotidien;
  titre: string;
  question: string;
  principales: readonly [string, string, string];
  complements: readonly string[];
};

export const ZONES_DU_QUOTIDIEN = [
  {
    id: 'gare', axe: 'lieux', titre: 'Gare',
    question: 'Que propose le programme pour les guichets en gare ?',
    principales: ['p1c03-ss03-m004', 'p1c03-ss03-m005', 'p1c03-ss03-m002'],
    complements: ['p1c03-ss03-m008', 'p1c03-ss01-m004', 'p1c03-ss03-m003'],
  },
  {
    id: 'cantine', axe: 'lieux', titre: 'École et cantine',
    question: 'En plus du repas, quels frais scolaires sont concernés ?',
    principales: ['p4c02-ss02-m001', 'p4c04-ss03-m008', 'p4c02-ss02-m017'],
    complements: ['p4c02-ss02-m007', 'p3c02-ss05-m012', 'p4c04-ss03-m006'],
  },
  {
    id: 'bibliotheque', axe: 'lieux', titre: 'Bibliothèque',
    question: 'Quels autres lieux le programme propose-t-il de rendre gratuits ?',
    principales: ['p4c03-ss01-m005', 'p4c03-ss01-m007', 'p1c03-ss01-m012'],
    complements: ['p4c03-ss01-m003', 'p4c03-ss01-m006', 'p4c02-ss01-m003'],
  },
  {
    id: 'creche', axe: 'lieux', titre: 'Crèche',
    question: 'Comment trouver une place et à quel coût ?',
    principales: ['p3c03-ss04-m001', 'p3c03-ss04-m002', 'p3c03-ss04-m003'],
    complements: ['p3c03-ss04-m006', 'p3c03-ss04-m007', 'p3c03-ss04-m009'],
  },
  {
    id: 'campus', axe: 'lieux', titre: 'Campus',
    question: 'Qu’est-ce qui est proposé pour étudier, déjeuner et se soigner sur le campus ?',
    principales: ['p3c02-ss03-m003', 'p4c02-ss06-m002', 'p4c02-ss06-m012'],
    complements: ['p4c02-ss06-m004', 'p4c02-ss06-m011', 'p3c02-ss05-m013'],
  },
  {
    id: 'services-publics', axe: 'lieux', titre: 'Services publics',
    question: 'Où s’adresser pour faire une démarche près de chez soi ?',
    principales: ['p5c03-ss03-m004', 'p5c03-ss03-m005', 'p5c03-ss03-m009'],
    complements: ['p4c07-ss01-m005', 'p3c02-ss05-m014', 'p5c03-ss03-m008'],
  },
  {
    id: 'marche', axe: 'lieux', titre: 'Marché',
    question: 'Qu’est-ce qui changerait pour acheter des produits de saison et réduire les emballages ?',
    principales: ['p4c04-ss03-m007', 'p1c03-ss08-m009', 'p1c03-ss07-m005'],
    complements: ['p1c03-ss08-m008', 'p3c01-ss08-m008', 'p1c03-ss07-m004'],
  },
  {
    id: 'centre-de-sante', axe: 'lieux', titre: 'Centre de santé',
    question: 'Que propose le programme pour trouver un médecin et payer ses soins ?',
    principales: ['p4c04-ss04-m009', 'p3c01-ss08-m001', 'p4c04-ss04-m012'],
    complements: ['p4c04-ss04-m011', 'p3c01-ss08-m005', 'p4c04-ss04-m018'],
  },
  {
    id: 'logement', axe: 'lieux', titre: 'Logement',
    question: 'Quelles mesures concernent le loyer, l’isolation et l’accès à un logement ?',
    principales: ['p5c03-ss04-m005', 'p1c03-ss05-m001', 'p5c03-ss04-m004'],
    complements: ['p5c03-ss04-m003', 'p3c02-ss03-m004', 'p1c03-ss05-m004', 'p3c02-ss05-m003', 'p1c03-ss02-m001'],
  },
  {
    id: 'travail', axe: 'lieux', titre: 'Lieu de travail',
    question: 'Quels droits sont proposés pour le temps de travail, la santé et la représentation ?',
    principales: ['p3c01-ss04-m001', 'p3c01-ss06-m005', 'p2c01-ss03-m004'],
    complements: ['p3c01-ss06-m004', 'p3c01-ss06-m002', 'p2c01-ss03-m007', 'p3c01-ss04-m007'],
  },
  {
    id: 'sport', axe: 'lieux', titre: 'Équipement sportif',
    question: 'Comment pratiquer un sport près de chez soi, avec ou sans handicap ?',
    principales: ['p4c03-ss02-m006', 'p4c03-ss02-m008', 'p4c03-ss02-m001'],
    complements: ['p4c03-ss02-m002', 'p4c03-ss02-m005', 'p4c03-ss03-m004'],
  },
  {
    id: 'ferme', axe: 'lieux', titre: 'Ferme',
    question: 'Que propose le programme pour s’installer, vendre sa production et protéger les terres ?',
    principales: ['p1c03-ss08-m005', 'p1c03-ss08-m002', 'p1c03-ss08-m006'],
    complements: ['p1c03-ss08-m001', 'p1c03-ss08-m004', 'p1c03-ss08-m003', 'p4c02-ss04-m009'],
  },
  {
    id: 'matin', axe: 'moments', titre: 'Début de journée',
    question: 'Partir à vélo, prendre une correspondance ou déposer un enfant. Que prévoit le programme ?',
    principales: ['p1c03-ss03-m010', 'p1c03-ss03-m002', 'p3c03-ss04-m002'],
    complements: ['p1c03-ss03-m008', 'p1c03-ss03-m014', 'p3c03-ss04-m006'],
  },
  {
    id: 'midi', axe: 'moments', titre: 'Pause de midi',
    question: 'Que propose le programme pour déjeuner au Crous, à la cantine ou avec des produits de saison ?',
    principales: ['p3c02-ss03-m003', 'p4c04-ss03-m008', 'p4c04-ss03-m007'],
    complements: ['p4c02-ss02-m001', 'p4c04-ss03-m004', 'p3c01-ss08-m008'],
  },
  {
    id: 'apres-midi', axe: 'moments', titre: 'Après-midi',
    question: 'Aller à la bibliothèque, faire du sport ou passer au guichet. Quelles propositions s’y rattachent ?',
    principales: ['p4c03-ss01-m005', 'p4c03-ss02-m001', 'p5c03-ss03-m004'],
    complements: ['p1c03-ss01-m012', 'p4c03-ss02-m006', 'p4c07-ss01-m005'],
  },
  {
    id: 'soir', axe: 'moments', titre: 'Soirée',
    question: 'Se déconnecter du travail, rentrer chez soi ou regarder un film. Que propose le programme ?',
    principales: ['p3c01-ss06-m011', 'p1c03-ss05-m001', 'p4c03-ss01-m006'],
    complements: ['p2c02-ss03-m008', 'p4c01-ss02-m006'],
  },
  {
    id: 'petite-enfance', axe: 'vie', titre: 'Petite enfance',
    question: 'Comment accueillir les jeunes enfants et accompagner leurs familles ?',
    principales: ['p3c03-ss04-m001', 'p3c03-ss04-m004', 'p3c03-ss04-m003'],
    complements: ['p3c03-ss04-m009', 'p3c02-ss07-m002', 'p4c04-ss04-m005'],
  },
  {
    id: 'scolarite', axe: 'vie', titre: 'Années d’école',
    question: 'Que prévoit le programme pour étudier, être accompagné et trouver son orientation ?',
    principales: ['p4c02-ss02-m001', 'p4c02-ss02-m003', 'p3c02-ss05-m008'],
    complements: ['p4c02-ss04-m011', 'p4c02-ss02-m020', 'p4c03-ss03-m001', 'p3c02-ss02-m013'],
  },
  {
    id: 'etudes', axe: 'vie', titre: 'Études et formation',
    question: 'Comment accéder à une formation, se loger pendant ses études ou reprendre une formation adulte ?',
    principales: ['p4c02-ss06-m001', 'p3c02-ss03-m004', 'p4c02-ss04-m013'],
    complements: ['p4c02-ss06-m002', 'p4c02-ss06-m003', 'p4c02-ss04-m007', 'p3c01-ss09-m002'],
  },
  {
    id: 'premier-emploi', axe: 'vie', titre: 'Entrée dans la vie professionnelle',
    question: 'Quelles protections pour les stages, l’alternance et les premiers contrats ?',
    principales: ['p2c02-ss03-m002', 'p3c01-ss09-m004', 'p3c01-ss03-m001'],
    complements: ['p3c02-ss03-m005', 'p3c02-ss03-m006', 'p3c01-ss05-m004'],
  },
  {
    id: 'vie-active', axe: 'vie', titre: 'Vie active',
    question: 'Que prévoit le programme pour le salaire, les congés et les changements de contrat ?',
    principales: ['p2c02-ss03-m001', 'p3c01-ss04-m002', 'p3c01-ss09-m001'],
    complements: ['p3c02-ss07-m006', 'p3c01-ss09-m003', 'p3c02-ss05-m005', 'p3c01-ss02-m001'],
  },
  {
    id: 'retraite', axe: 'vie', titre: 'Retraite et avancée en âge',
    question: 'Que propose le programme pour partir à la retraite, vivre chez soi ou être accueilli en établissement ?',
    principales: ['p3c01-ss07-m001', 'p3c02-ss04-m008', 'p3c02-ss04-m003'],
    complements: ['p3c01-ss07-m002', 'p3c02-ss04-m011', 'p3c02-ss04-m010', 'p3c01-ss07-m007'],
  },
] as const satisfies readonly ZoneQuotidien[];

export const LIEUX_DU_QUOTIDIEN = ZONES_DU_QUOTIDIEN.filter((zone) => zone.axe === 'lieux');
