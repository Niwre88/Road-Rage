import { describe, it, expect } from 'vitest';
import { buildTrack } from '../src/track/track.js';
import { planRoadside, railAt } from '../src/track/roadside.js';

const track = buildTrack({ segments: [{ len: 200, curve: 0, hill: 0 }, { len: 300, curve: 0.009, hill: 0 }, { len: 300, curve: 0, hill: 0 }] });

describe('planRoadside', () => {
  it('puts a guard rail on the outer side of a sharp right curve', () => {
    const plan = planRoadside(track, { rails: 0, waterSide: 0 }, 1);
    expect(railAt(plan, 350, -1)).toBe(true);
    expect(railAt(plan, 350, 1)).toBe(false);
    expect(railAt(plan, 100, -1)).toBe(false);
  });
  it('rails the water side along the whole track', () => {
    const plan = planRoadside(track, { rails: 0, waterSide: -1 }, 1);
    for (let s = 40; s < 760; s += 50) expect(railAt(plan, s, -1)).toBe(true);
  });
  it('places curve warning signs before curves on the outer side', () => {
    const plan = planRoadside(track, { rails: 0, waterSide: 0 }, 1);
    expect(plan.signs.some((g) => g.s > 120 && g.s < 260 && g.side === -1 && g.dir === 1)).toBe(true);
  });
});
