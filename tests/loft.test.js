import { describe, it, expect } from 'vitest';
import { loft } from '../src/render/loft.js';

describe('loft', () => {
  const st = [{ z: 0, w: 0.2, top: 0.1, bot: 0.1 }, { z: 1, w: 0.4, top: 0.2, bot: 0.3, cy: 0.5 }, { z: 2, w: 0.1, top: 0.05, bot: 0.05 }];
  it('has (rows × (segments+1)) ring vertices plus two cap centres', () => {
    const g = loft(st, { segments: 16, steps: 3 });
    const rows = (st.length - 1) * 3 + 1;
    expect(g.attributes.position.count).toBe(rows * 17 + 2);
  });
  it('passes through the given stations', () => {
    const g = loft(st, { segments: 16, steps: 1 });
    const p = g.attributes.position;
    // second ring, angle 0 → x = w
    expect(p.getX(17)).toBeCloseTo(0.4, 5);
    expect(p.getZ(17)).toBeCloseTo(1, 5);
    // a quarter turn → y = cy + top
    expect(p.getY(17 + 4)).toBeCloseTo(0.7, 5);
  });
  it('normals are unit length', () => {
    const g = loft(st, { segments: 12, steps: 2 });
    const n = g.attributes.normal;
    for (let i = 0; i < n.count; i++) expect(Math.hypot(n.getX(i), n.getY(i), n.getZ(i))).toBeCloseTo(1, 3);
  });
  it('normals point outwards', () => {
    const g = loft(st, { segments: 16, steps: 1 });
    const n = g.attributes.normal;
    // second ring: angle 0 → +x, quarter turn → +y
    expect(n.getX(17)).toBeGreaterThan(0.5);
    expect(n.getY(17 + 4)).toBeGreaterThan(0.5);
  });
});
