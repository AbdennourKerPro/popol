import { AXES_DU_QUOTIDIEN, ZONES_DU_QUOTIDIEN, type AxeQuotidien, type ZoneQuotidien } from '../content/quotidien';

type AutrePage = 'jeu' | 'militant' | 'mentions' | 'explorer' | null;

export type Route =
  | { page: AutrePage }
  | { page: 'quotidien'; axe: AxeQuotidien; zone?: ZoneQuotidien };

function estAxe(axe: string | undefined): axe is AxeQuotidien {
  return axe !== undefined && Object.hasOwn(AXES_DU_QUOTIDIEN, axe);
}

export function lireRoute(hash: string): Route {
  const path = hash.replace(/^#/, '');
  const [page, axe, id, ...extra] = path.split('/');

  if (page === 'quotidien') {
    if (!estAxe(axe)) return { page, axe: 'lieux' };
    const zone = extra.length === 0 && id
      ? ZONES_DU_QUOTIDIEN.find((zone) => zone.axe === axe && zone.id === id)
      : undefined;
    return { page, axe, zone };
  }

  if (path === 'jeu' || path === 'militant' || path === 'mentions' || path === 'explorer') return { page: path };
  return { page: null };
}

export function lienQuotidien(axe: AxeQuotidien, id?: string) {
  return id ? `#quotidien/${axe}/${id}` : `#quotidien/${axe}`;
}
