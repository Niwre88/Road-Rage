import { describe, it, expect } from 'vitest';
import { combineInputs, padSteer, approach } from '../src/input/input.js';

describe('input helpers', () => {
  it('combines sources: max throttle/brake, strongest steer, punch from anyone', () => {
    const r = combineInputs([
      { throttle: 0.2, brake: 0, steer: -0.3, punch: 0 },
      { throttle: 1, brake: 0.5, steer: 0.8, punch: -1 },
    ]);
    expect(r).toEqual({ throttle: 1, brake: 0.5, steer: 0.8, punch: -1, kick: 0, nitro: false });
  });
  it('auto-gas applies full throttle unless braking', () => {
    expect(combineInputs([{ throttle: 0, brake: 0, steer: 0, punch: 0 }], { autoGas: true }).throttle).toBe(1);
    expect(combineInputs([{ throttle: 0, brake: 1, steer: 0, punch: 0 }], { autoGas: true }).throttle).toBe(0);
  });
  it('steering pad maps position to -1..1 with a small dead zone', () => {
    const rect = { left: 0, width: 200 };
    expect(padSteer(100, rect)).toBe(0);
    expect(padSteer(104, rect)).toBe(0);
    expect(padSteer(0, rect)).toBe(-1);
    expect(padSteer(200, rect)).toBe(1);
    expect(padSteer(150, rect)).toBeGreaterThan(0.5);
  });
  it('approach moves towards a target with a limited rate', () => {
    expect(approach(0, 1, 0.1, 5)).toBeCloseTo(0.5);
    expect(approach(0.9, 1, 0.1, 5)).toBe(1);
  });
});
