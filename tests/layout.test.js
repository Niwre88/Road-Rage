import { describe, it, expect } from 'vitest';
import { TRACKS, makeSegments } from '../src/core/data.js';
import { buildTrack } from '../src/track/track.js';

// The terrain is built in strips beside the road: a route that loops back or crosses itself
// would put one stretch's hills on top of another stretch's road.
describe('track layouts', () => {
  for (const t of TRACKS) {
    it(`${t.id}: never comes back near itself on any level`, () => {
      for (let level = 1; level <= 5; level++) {
        const tr = buildTrack({ segments: makeSegments(t, level) });
        const P = [], w = {};
        for (let s = 0; s < tr.length; s += 8) { tr.toWorld(s, 0, w); P.push([s, w.x, w.z]); }
        let min = Infinity;
        for (let a = 0; a < P.length; a++) for (let b = a + 1; b < P.length; b++) {
          if (P[b][0] - P[a][0] < 400) continue;
          min = Math.min(min, Math.hypot(P[a][1] - P[b][1], P[a][2] - P[b][2]));
        }
        expect(min, `level ${level}`).toBeGreaterThan(150);
      }
    });
  }
});
