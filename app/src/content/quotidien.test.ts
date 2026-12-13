import { expect, test } from 'vitest';
import { hasMesure } from '../lib/programme';
import { LIEUX_DU_QUOTIDIEN as lieux } from './quotidien';

test('les adresses sont uniques et toutes les scènes sont sourcées', () => {
  expect(new Set(lieux.map(l => l.id)).size).toBe(lieux.length);
  for (const lieu of lieux) {
    expect(new Set(lieu.scenes.map(s => s.id)).size).toBe(lieu.scenes.length);
    for (const { mesureId } of lieu.scenes) expect(hasMesure(mesureId), mesureId).toBe(true);
  }
});

test('la balade permet de rejoindre tous les lieux depuis chaque départ', () => {
  for (const depart of lieux) {
    const visites = new Set([depart.id]);
    for (const id of visites) {
      const lieu = lieux.find(l => l.id === id)!;
      expect(lieu.voisins).not.toContain(id);
      for (const voisin of lieu.voisins) visites.add(voisin);
    }
    expect(visites.size).toBe(lieux.length);
  }
});

test('les deux quartiers proposent chacun six lieux et six scènes par lieu', () => {
  for (const quartier of ['centre', 'rives']) {
    const adresses = lieux.filter(l => l.quartier === quartier);
    expect(adresses).toHaveLength(6);
    for (const lieu of adresses) expect(lieu.scenes).toHaveLength(6);
    expect(adresses.some(l => l.voisins.some(id => lieux.find(v => v.id === id)?.quartier !== quartier))).toBe(true);
  }
});

test('la carte présente 72 mesures distinctes', () => {
  const ids = lieux.flatMap(lieu => lieu.scenes.map(scene => scene.mesureId));
  expect(new Set(ids).size).toBe(72);
});
