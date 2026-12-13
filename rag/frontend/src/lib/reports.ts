import type { ReportCategory, ReportStatus } from './types';

export const CATEGORIES: { id: ReportCategory; label: string; hint: string }[] = [
  { id: 'bug', label: 'Bug', hint: 'Un bouton, un affichage ou une page ne fonctionne pas.' },
  { id: 'reponse', label: 'Réponse à revoir', hint: 'Une réponse fausse, incomplète ou mal sourcée.' },
  { id: 'suggestion', label: 'Suggestion', hint: 'Une idée pour améliorer Chati.' },
  { id: 'autre', label: 'Autre', hint: 'Tout le reste.' },
];
export const STATUSES: { id: ReportStatus; label: string }[] = [
  { id: 'nouveau', label: 'Nouveau' }, { id: 'en_cours', label: 'En cours' },
  { id: 'resolu', label: 'Résolu' }, { id: 'ecarte', label: 'Écarté' },
];
export const categoryLabel = (id: ReportCategory) => CATEGORIES.find(c => c.id === id)?.label ?? id;
export const statusLabel = (id: ReportStatus) => STATUSES.find(s => s.id === id)?.label ?? id;
export const reportDate = (iso: string) => new Date(iso).toLocaleString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
