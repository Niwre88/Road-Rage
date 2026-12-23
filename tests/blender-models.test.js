import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import POSE from '../src/render/riderPose.json';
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
  it('die Farbtabelle passt in die Textur', () => { expect(Object.keys(PALETTE).length).toBeLessThanOrEqual(64); });
  it('bleibt klein genug fürs Handy', () => {
    const all = readdirSync(new URL('../public/models/', import.meta.url)).filter((f) => f.endsWith('.glb'));
    expect(all.reduce((sum, f) => sum + read(f.slice(0, -4)).size, 0)).toBeLessThan(6e6);
  });
});
