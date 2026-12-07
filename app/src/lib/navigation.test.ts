import { expect, test } from 'vitest';
import { lienQuotidien, lireRoute } from './navigation';

test.each([
  ['lieux', 'gare'],
  ['moments', 'midi'],
  ['vie', 'retraite'],
] as const)('le lien direct ouvre %s / %s', (axe, id) => {
  expect(lireRoute(lienQuotidien(axe, id))).toMatchObject({ page: 'quotidien', axe, zone: { id } });
  expect(lireRoute(lienQuotidien(axe))).toEqual({ page: 'quotidien', axe, zone: undefined });
});

test('les entrées inconnues reviennent à la vue d’ensemble appropriée', () => {
  expect(lireRoute('#quotidien')).toEqual({ page: 'quotidien', axe: 'lieux' });
  expect(lireRoute('#quotidien/inconnu/gare')).toEqual({ page: 'quotidien', axe: 'lieux' });
  expect(lireRoute('#quotidien/moments/gare')).toEqual({ page: 'quotidien', axe: 'moments', zone: undefined });
  expect(lireRoute('#quotidien/lieux/gare/suite')).toEqual({ page: 'quotidien', axe: 'lieux', zone: undefined });
});

test.each(['jeu', 'militant', 'explorer', 'mentions'])('la route %s conserve son écran', (page) => {
  expect(lireRoute('#' + page)).toEqual({ page });
});
