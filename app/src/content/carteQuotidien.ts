import {
  Baby, Briefcase, Building2, Dumbbell, GraduationCap, HeartPulse, House,
  Library, School, ShoppingBasket, Sprout, TrainFront, type LucideIcon,
} from 'lucide-react';
import type { LIEUX_DU_QUOTIDIEN } from './quotidien';

type Repere = {
  x: number;
  y: number;
  Icone: LucideIcon;
  teinte: 'lavande' | 'corail' | 'menthe' | 'ocre';
};

type IdLieu = typeof LIEUX_DU_QUOTIDIEN[number]['id'];

export const REPERES_DU_QUOTIDIEN = {
  gare: { x: 13, y: 19, Icone: TrainFront, teinte: 'lavande' },
  cantine: { x: 38, y: 15, Icone: School, teinte: 'ocre' },
  bibliotheque: { x: 63, y: 19, Icone: Library, teinte: 'lavande' },
  creche: { x: 87, y: 16, Icone: Baby, teinte: 'corail' },
  campus: { x: 13, y: 47, Icone: GraduationCap, teinte: 'lavande' },
  'services-publics': { x: 37, y: 48, Icone: Building2, teinte: 'lavande' },
  marche: { x: 62, y: 45, Icone: ShoppingBasket, teinte: 'ocre' },
  'centre-de-sante': { x: 86, y: 47, Icone: HeartPulse, teinte: 'corail' },
  logement: { x: 14, y: 78, Icone: House, teinte: 'corail' },
  travail: { x: 37, y: 75, Icone: Briefcase, teinte: 'ocre' },
  sport: { x: 62, y: 80, Icone: Dumbbell, teinte: 'menthe' },
  ferme: { x: 86, y: 78, Icone: Sprout, teinte: 'menthe' },
} satisfies Record<IdLieu, Repere>;
