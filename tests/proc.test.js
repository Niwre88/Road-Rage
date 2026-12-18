import { describe, it, expect } from 'vitest';
import { valueField, fbmField, normalMapFromHeight } from '../src/render/proc.js';

describe('procedural fields', () => {
  it('value noise tiles seamlessly', () => {
    const S = 64, f = valueField(S, 8, 3);
    // wrapping neighbour difference is as small as an interior neighbour difference
    let wrap = 0, inner = 0;
    for (let y = 0; y < S; y++) { wrap += Math.abs(f[y * S] - f[y * S + S - 1]); inner += Math.abs(f[y * S + 1] - f[y * S]); }
    expect(wrap).toBeLessThan(inner * 3 + 0.5);
  });
  it('fbm stays in [0,1]', () => {
    const f = fbmField(64, 4, 4, 9);
    for (const v of f) { expect(v).toBeGreaterThanOrEqual(0); expect(v).toBeLessThanOrEqual(1); }
  });
  it('flat height gives a flat (128,128,255) normal map', () => {
    const n = normalMapFromHeight(new Float32Array(16).fill(0.5), 4);
    expect([n[0], n[1], n[2]]).toEqual([128, 128, 255]);
  });
});
