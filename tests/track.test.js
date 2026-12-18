import { describe, it, expect } from 'vitest';
import { buildTrack } from '../src/track/track.js';
import { mulberry32 } from '../src/core/rng.js';

describe('buildTrack', () => {
  const straight = buildTrack({ segments: [{ len: 400, curve: 0, hill: 0 }] });
  const curvy = buildTrack({ segments: [{ len: 100, curve: 0, hill: 0 }, { len: 300, curve: 0.01, hill: 20 }, { len: 200, curve: -0.006, hill: -10 }] });

  it('length is the sum of segment lengths', () => {
    expect(curvy.length).toBeCloseTo(600, 5);
  });
  it('straight track travels along -z with heading 0', () => {
    const p = straight.toWorld(150, 0);
    expect(p.x).toBeCloseTo(0, 5);
    expect(p.z).toBeCloseTo(-150, 3);
    expect(straight.sample(150).heading).toBeCloseTo(0, 6);
  });
  it('positive curve turns right (heading increases, x grows)', () => {
    const a = curvy.sample(120).heading, b = curvy.sample(380).heading;
    expect(b).toBeGreaterThan(a);
    expect(curvy.toWorld(400, 0).x).toBeGreaterThan(0);
  });
  it('is continuous', () => {
    let prev = curvy.toWorld(0, 0);
    for (let s = 1; s <= curvy.length; s += 1) {
      const p = curvy.toWorld(s, 0);
      expect(Math.hypot(p.x - prev.x, p.y - prev.y, p.z - prev.z)).toBeLessThan(1.05);
      prev = p;
    }
  });
  it('lateral offset is measured from the centre line', () => {
    const c = curvy.toWorld(250, 0), r = curvy.toWorld(250, 3);
    expect(Math.hypot(r.x - c.x, r.z - c.z)).toBeCloseTo(3, 3);
  });
  it('hill raises elevation', () => {
    expect(curvy.sample(400).y).toBeGreaterThan(15);
  });
  it('clamps s outside the track', () => {
    expect(curvy.sample(-50).heading).toBeCloseTo(curvy.sample(0).heading);
    expect(curvy.sample(9999).y).toBeCloseTo(curvy.sample(600).y);
  });
});

describe('mulberry32', () => {
  it('is deterministic and in [0,1)', () => {
    const a = mulberry32(42), b = mulberry32(42);
    for (let i = 0; i < 100; i++) { const v = a(); expect(v).toBe(b()); expect(v).toBeGreaterThanOrEqual(0); expect(v).toBeLessThan(1); }
  });
});
