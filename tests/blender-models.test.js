import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import POSE from '../src/render/riderPose.json';
import { THEMES } from '../src/render/themes.js';
import PALETTE from '../src/render/palette.json';

const read = (name) => {
  const f = readFileSync(new URL(`../public/models/${name}.glb`, import.meta.url));
  return { size: f.length, json: JSON.parse(f.subarray(20, 20 + f.readUInt32LE(12)).toString()) };
};
describe('Blender-Modelle', () => {
  it('Fahrer: alle Teile und nur Knochen, die das Spiel kennt', () => {
    const { json } = read('rider');
    const names = json.meshes.map((m) => m.name);
    for (const n of ['rider', 'riderFar', 'helmet', 'helmetFar', 'visor', 'bib']) expect(names).toContain(n);
    // "neutral_bone" heißt: es gibt Punkte ohne Gewicht, die in der Luft hängen bleiben würden
    for (const s of json.skins) for (const j of s.joints) expect(Object.keys(POSE)).toContain(json.nodes[j].name);
  });
  for (const kind of ['sport', 'naked', 'super']) {
    it(`Motorrad ${kind}: alle Teile, auch die für die Ferne`, () => {
      const { json } = read('bike-' + kind);
      const mesh = (n) => json.meshes.find((m) => m.name === n);
      for (const n of ['lack', 'lackFern', 'teile', 'teileFern', 'radVorn', 'radVornFern', 'radHinten', 'radHintenFern', 'licht', 'nummer']) {
        expect(mesh(n), n).toBeTruthy();
        expect(mesh(n).primitives, n).toHaveLength(1);   // mehrere Materialien würden beim Laden in Teile zerfallen
      }
      // das Fernrad muss so groß sein wie das echte (die Vereinfachung hatte schon einmal den Reifen verschluckt)
      for (const n of ['radVorn', 'radVornFern', 'radHinten', 'radHintenFern']) expect(json.accessors[mesh(n).primitives[0].attributes.POSITION].max[1], n).toBeCloseTo(0.31, 2);
    });
  }
  it('Fahrzeuge: jede Art hat alle Teile und die richtige Größe für den Verkehr', () => {
    const { json } = read('cars');
    const mesh = (n) => json.meshes[json.nodes.find((o) => o.name === n)?.mesh];   // wie assets.js: über den Knotennamen (gleiche Netze sind zusammengelegt)
    const box = (n) => json.accessors[mesh(n).primitives[0].attributes.POSITION];
    const size = { car: [4.4, 1.85], hatch: [3.9, 1.75], pickup: [5.4, 2.0], van: [5.2, 2.0], truck: [9.5, 2.5] };   // wie in traffic.js
    for (const [kind, [len, width]] of Object.entries(size)) {
      for (const n of ['lack', 'teile', 'rad', 'lackFern', 'teileFern', 'licht', 'rueck']) {
        expect(mesh(`${kind}_${n}`), `${kind}_${n}`).toBeTruthy();
        expect(mesh(`${kind}_${n}`).primitives, `${kind}_${n}`).toHaveLength(1);
      }
      const front = Math.min(...['lack', 'teile'].map((n) => box(`${kind}_${n}`).min[2])), back = Math.max(...['lack', 'teile'].map((n) => box(`${kind}_${n}`).max[2]));
      expect(Math.abs(back - front - len), kind + ' Länge').toBeLessThan(0.2);
      expect(Math.abs(box(`${kind}_lack`).max[0] * 2 - width), kind + ' Breite').toBeLessThan(0.45);   // Spiegel gehören zum Lack
      expect(front, kind + ' Front zeigt nach -z').toBeLessThan(-len / 2 + 0.1);
    }
    for (const n of ['police_teile', 'police_blauA', 'police_blauB']) expect(mesh(n), n).toBeTruthy();
  });
  it('Natur: jede Pflanze der Landschaften hat Stamm, Laub und eine Fassung für die Ferne', () => {
    const names = new Set(read('nature').json.nodes.map((n) => n.name));
    for (const kind of new Set(Object.values(THEMES).flatMap((t) => t.trees))) {
      if (kind === 'cactus') { expect(names.has('cactus0_koerper')).toBe(true); continue; }
      if (kind === 'rock') { for (const i of [0, 1, 2]) expect(names.has(`rock${i}_stein`)).toBe(true); continue; }
      for (const p of ['holz', 'blatt', 'blattM', 'blattF']) expect(names.has(`${kind}0_${p}`), `${kind}0_${p}`).toBe(true);
    }
  });
  it('Gebäude: alle Arten mit Wänden, Teilen, Fenstern und Lampen', () => {
    const names = new Set(read('gebaeude').json.nodes.map((n) => n.name));
    for (const kind of ['landhaus', 'fachwerk', 'bungalow', 'scheune', 'lehmhaus', 'tanke']) for (const p of ['wand', 'teile', 'teileFern', 'glas', 'licht']) expect(names.has(`${kind}_${p}`), `${kind}_${p}`).toBe(true);
    for (const kind of ['bank', 'kuebel', 'automat', 'cafe', 'klima', 'wassertank']) expect(names.has(kind + '_teile'), kind).toBe(true);
  });
  it('die Farbtabelle passt in die Textur', () => { expect(Object.keys(PALETTE).length).toBeLessThanOrEqual(64); });
  it('bleibt klein genug fürs Handy', () => {
    const all = readdirSync(new URL('../public/models/', import.meta.url)).filter((f) => f.endsWith('.glb'));
    expect(all.reduce((sum, f) => sum + read(f.slice(0, -4)).size, 0)).toBeLessThan(6e6);
  });
});
