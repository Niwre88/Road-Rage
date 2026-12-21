import { describe, it, expect } from 'vitest';
import { TRACKS } from '../src/core/data.js';
import { Race } from '../src/game/race.js';
import { createTerrainModel, VERGE } from '../src/render/road.js';
import { THEMES } from '../src/render/themes.js';

describe('terrain', () => {
  for (const t of TRACKS) {
    it(`${t.id}: ground never rises onto the road, objects sit on the drawn ground`, () => {
      const race = new Race(t, { seed: 3, level: 3 });
      const tr = race.track, hw = tr.halfWidth;
      const terrain = createTerrainModel(tr, THEMES[t.theme], t.seed, 'medium');
      // 1) sample the ground everywhere beside the road: wherever it lies over any stretch of road,
      //    it must be below that road surface
      const w = {}, tmp = {}, road = [];
      for (let s = 0; s < tr.length; s += 4) { tr.sample(s, tmp); road.push([tmp.x, tmp.z, tmp.y]); }
      let worst = -Infinity;
      for (let s = 0; s < tr.length; s += 6) {
        for (const lat of [-300, -150, -80, -40, -20, 20, 40, 80, 150, 300]) {
          const l = terrain.clampLateral(Math.round(s / tr.step), lat);
          if (Math.abs(l) <= hw + VERGE) continue;
          tr.toWorld(s, l, w);
          const y = terrain.rawHeight(s, l);
          for (const [x, z, ry] of road) {
            if ((x - w.x) ** 2 + (z - w.z) ** 2 < (hw + 0.5) ** 2) worst = Math.max(worst, y - ry);
          }
        }
      }
      expect(worst).toBeLessThan(0);
      // 2) height() matches the mesh exactly at its own vertices and is continuous in between
      for (let i = 0; i < tr.count - 2; i += 37) {
        for (const side of [-1, 1]) {
          const c = terrain.column(i - (i % terrain.tStep), side);
          for (let r = 1; r < 12; r += 3) {
            const s = (i - (i % terrain.tStep)) * tr.step;
            expect(terrain.height(s, side * c.L[r])).toBeCloseTo(c.H[r], 3);
          }
        }
      }
    });
  }
});
