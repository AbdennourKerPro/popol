import { expect, test } from 'vitest';
import { hasMesure, mesure } from '../lib/programme';
import { REPERES_DU_QUOTIDIEN } from './carteQuotidien';
import { LIEUX_DU_QUOTIDIEN, ZONES_DU_QUOTIDIEN } from './quotidien';

test('le catalogue couvre 12 lieux, 4 moments et 6 étapes de vie', () => {
  expect(LIEUX_DU_QUOTIDIEN).toHaveLength(12);
  expect(ZONES_DU_QUOTIDIEN.filter(({ axe }) => axe === 'moments')).toHaveLength(4);
  expect(ZONES_DU_QUOTIDIEN.filter(({ axe }) => axe === 'vie')).toHaveLength(6);

  const routes = ZONES_DU_QUOTIDIEN.map(({ axe, id }) => `${axe}/${id}`);
  expect(new Set(routes).size).toBe(routes.length);
});

test('chaque zone présente trois principales et des compléments distincts du même corpus', () => {
  const total = new Set<string>();
  for (const zone of ZONES_DU_QUOTIDIEN) {
    expect(zone.principales, zone.id).toHaveLength(3);
    expect(zone.complements.length, zone.id).toBeGreaterThanOrEqual(zone.axe === 'lieux' ? 3 : 2);
    expect(zone.complements.length, zone.id).toBeLessThanOrEqual(zone.axe === 'lieux' ? 6 : 5);
    const ids = [...zone.principales, ...zone.complements];
    const uniques = new Set<string>(ids);
    expect(uniques.size, zone.id).toBe(ids.length);
    for (const id of ids) {
      expect(hasMesure(id), id).toBe(true);
      expect(uniques.has(mesure(id).parent ?? ''), id).toBe(false);
      total.add(id);
    }
  }
  expect(total.size).toBeGreaterThanOrEqual(80);
});

test('la carte contient un repère par lieu, situé à l’intérieur du dessin', () => {
  const ids = LIEUX_DU_QUOTIDIEN.map(({ id }) => id);
  expect(Object.keys(REPERES_DU_QUOTIDIEN).sort()).toEqual(ids.sort());
  for (const [id, { x, y }] of Object.entries(REPERES_DU_QUOTIDIEN)) {
    for (const coordonnee of [x, y]) {
      expect(coordonnee, id).toBeGreaterThan(0);
      expect(coordonnee, id).toBeLessThan(100);
    }
  }
});

test('les trois premières mesures historiques restent dans leurs lieux', () => {
  expect(ZONES_DU_QUOTIDIEN.find(({ id }) => id === 'gare')?.principales[0]).toBe('p1c03-ss03-m004');
  expect(ZONES_DU_QUOTIDIEN.find(({ id }) => id === 'cantine')?.principales[0]).toBe('p4c02-ss02-m001');
  expect(ZONES_DU_QUOTIDIEN.find(({ id }) => id === 'bibliotheque')?.principales[0]).toBe('p4c03-ss01-m005');
});
