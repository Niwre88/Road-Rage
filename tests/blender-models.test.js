import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import POSE from '../src/render/riderPose.json';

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
  it('bleibt klein genug fürs Handy', () => {
    expect(existsSync(new URL('../public/models/rider.glb', import.meta.url))).toBe(true);
    expect(read('rider').size).toBeLessThan(1.6e6);
  });
});
