import { describe, it, expect } from 'vitest';
import { buildTrack } from '../src/track/track.js';
import { BIKES } from '../src/core/data.js';
import { createRider, stepRider, gearFor, rpmFor } from '../src/game/rider.js';

const straight = buildTrack({ segments: [{ len: 5000, curve: 0, hill: 0 }] });
const curve = buildTrack({ segments: [{ len: 5000, curve: 0.008, hill: 0 }] });
const bike = BIKES[0];
const IN = (o = {}) => ({ throttle: 0, brake: 0, steer: 0, punch: 0, ...o });
const run = (r, input, track, secs, dt = 1 / 60) => { for (let t = 0; t < secs; t += dt) stepRider(r, input, track, dt); };

describe('rider physics', () => {
  it('reaches >=95% top speed within 20 s on full throttle', () => {
    const r = createRider({ id: 0, name: 'P', bike, s: 0, x: 3 });
    run(r, IN({ throttle: 1 }), straight, 20);
    expect(r.speed).toBeGreaterThanOrEqual(0.95 * bike.topSpeed);
    expect(r.speed).toBeLessThanOrEqual(bike.topSpeed + 1e-6);
    expect(r.s).toBeGreaterThan(500);
  });
  it('brakes from top speed to 0 in under 6 s', () => {
    const r = createRider({ id: 0, name: 'P', bike, s: 0, x: 3 });
    r.speed = bike.topSpeed;
    run(r, IN({ brake: 1 }), straight, 6);
    expect(r.speed).toBe(0);
  });
  it('drifts outward (left, negative x) in a right curve without steering', () => {
    const r = createRider({ id: 0, name: 'P', bike, s: 2500, x: 0 }); // mid-segment: full curvature
    r.speed = 45;
    run(r, IN({ throttle: 1 }), curve, 2);
    expect(r.x).toBeLessThan(-1);
  });
  it('steering right moves right', () => {
    const r = createRider({ id: 0, name: 'P', bike, s: 0, x: 0 });
    r.speed = 30;
    run(r, IN({ throttle: 1, steer: 1 }), straight, 0.6);
    expect(r.x).toBeGreaterThan(1);
  });
  it('caps speed at 45% of top when off the road', () => {
    const r = createRider({ id: 0, name: 'P', bike, s: 0, x: straight.halfWidth + 4 });
    r.speed = bike.topSpeed;
    run(r, IN({ throttle: 1 }), straight, 4);
    expect(r.offroad).toBe(true);
    expect(r.speed).toBeLessThanOrEqual(0.45 * bike.topSpeed + 0.5);
  });
  it('gears go 1..6 and rpm stays within 0..1', () => {
    expect(gearFor(0, 50)).toBe(1);
    expect(gearFor(50, 50)).toBe(6);
    for (let v = 0; v <= 50; v += 2.5) { const r = rpmFor(v, 50); expect(r).toBeGreaterThanOrEqual(0); expect(r).toBeLessThanOrEqual(1); }
  });
  it('starts a punch and flags it ready after a short wind-up', () => {
    const r = createRider({ id: 0, name: 'P', bike, s: 0, x: 0 });
    stepRider(r, IN({ punch: 1 }), straight, 1 / 60);
    expect(r.punchSide).toBe(1);
    let ready = false;
    for (let i = 0; i < 30; i++) { stepRider(r, IN(), straight, 1 / 60); if (r.punchReady) ready = true; }
    expect(ready).toBe(true);
  });
});
