import { describe, it, expect } from 'vitest';
import { TRACKS, BIKES } from '../src/core/data.js';
import { Race } from '../src/game/race.js';
import { createRider, stepRider, topSpeedOf } from '../src/game/rider.js';
import { resolveKick, KICK } from '../src/game/combat.js';
import { buildTrack } from '../src/track/track.js';

const IDLE = { throttle: 0, brake: 0, steer: 0, punch: 0 };
const GAS = { throttle: 1, brake: 0, steer: 0, punch: 0 };
const track = buildTrack({ segments: [{ len: 3000, curve: 0, hill: 0 }] });
const mkRace = (o = {}) => new Race(TRACKS[0], { level: 1, bike: BIKES[0], seed: 7, segments: [{ len: 3000, curve: 0, hill: 0 }], traffic: false, police: false, ...o });

describe('kick', () => {
  it('shoves the target sideways much harder than a punch', () => {
    const a = createRider({ id: 1, name: 'A', bike: BIKES[0], s: 100, x: 0 });
    const b = createRider({ id: 2, name: 'B', bike: BIKES[0], s: 100, x: 1.1 });
    b.speed = 5;   // slow: no balance loss
    const hit = resolveKick(a, 1, [a, b], () => 0.5);
    expect(hit.target).toBe(b);
    expect(b.vx).toBeCloseTo(KICK.push, 5);
    expect(a.nitro).toBeGreaterThan(0.3);
  });
  it('misses when nobody is in reach', () => {
    const a = createRider({ id: 1, name: 'A', bike: BIKES[0], s: 100, x: 0 });
    const b = createRider({ id: 2, name: 'B', bike: BIKES[0], s: 100, x: 3.5 });
    expect(resolveKick(a, 1, [a, b])).toBe(null);
  });
  it('is thrown by input and lands after the wind-up', () => {
    const r = createRider({ id: 1, name: 'A', bike: BIKES[0], s: 100, x: 0 });
    stepRider(r, { ...IDLE, kick: -1 }, track, 1 / 60);
    expect(r.kickSide).toBe(-1);
    let landed = false;
    for (let i = 0; i < 30; i++) { stepRider(r, IDLE, track, 1 / 60); if (r.kickReady) landed = true; }
    expect(landed).toBe(true);
  });
});

describe('nitro', () => {
  it('raises the top speed while the tank lasts', () => {
    const a = createRider({ id: 1, name: 'A', bike: BIKES[0], s: 100, x: 0 });
    const b = createRider({ id: 2, name: 'B', bike: BIKES[0], s: 100, x: 0 });
    a.nitro = b.nitro = 1;
    for (let i = 0; i < 60 * 12; i++) { stepRider(a, GAS, track, 1 / 60); stepRider(b, { ...GAS, nitro: i > 60 * 10.5 }, track, 1 / 60); }
    expect(b.speed).toBeGreaterThan(a.speed + 3);
    expect(b.nitro).toBeLessThan(1);
    const top = topSpeedOf(a);
    a.boost = true;
    expect(topSpeedOf(a)).toBeGreaterThan(top);
  });
  it('does nothing with an empty tank', () => {
    const a = createRider({ id: 1, name: 'A', bike: BIKES[0], s: 100, x: 0 });
    a.nitro = 0;
    stepRider(a, { ...GAS, nitro: true }, track, 1 / 60);
    expect(a.boost).toBe(false);
  });
});

describe('pickups', () => {
  it('are spread along the track and picked up by riding over them', () => {
    const race = mkRace();
    expect(race.pickups.length).toBeGreaterThan(5);
    const pk = race.pickups.find((p) => p.kind !== 'nitro') || race.pickups[0];
    const p = race.player;
    race.countdown = 0;
    p.weapon = null; p.nitro = 0;
    p.s = pk.s - 0.5; p.x = pk.x; p.speed = 2;
    race.step(1 / 60, IDLE);
    if (pk.kind === 'nitro') expect(p.nitro).toBeGreaterThan(0.4); else expect(p.weapon).toBe(pk.kind);
    expect(pk.takenT).toBeGreaterThan(0);
    expect(race.drainEvents().some((e) => e.type === 'pickup')).toBe(true);
  });
  it('a different weapon on the road swaps the one in hand', () => {
    const race = mkRace();
    const pk = race.pickups.find((p) => p.kind !== 'nitro');
    const p = race.player;
    race.countdown = 0;
    p.weapon = pk.kind === 'chain' ? 'bat' : 'chain';
    p.s = pk.s - 0.5; p.x = pk.x; p.speed = 2;
    race.step(1 / 60, IDLE);
    expect(p.weapon).toBe(pk.kind);
  });
  it('are the same on every machine for the same race', () => {
    const a = mkRace({ seed: 99 }), b = mkRace({ seed: 99 });
    expect(a.pickups.map((p) => [p.s, p.kind])).toEqual(b.pickups.map((p) => [p.s, p.kind]));
  });
});

describe('police roadblocks', () => {
  it('park cars across the road and leave one gap', () => {
    const race = mkRace({ level: 3, traffic: true });
    race.spawnRoadblock(800);
    const parked = race.traffic.cars.filter((c) => c.parked);
    expect(parked.length).toBeGreaterThan(1);
    const { gap } = race.roadblocks[0];
    for (const c of parked) expect(Math.abs(c.x - gap)).toBeGreaterThan(c.width / 2 + 1.5);
    // riding through the gap is fine, into a car is a crash
    const p = race.player;
    race.countdown = 0;
    p.s = 790; p.x = gap; p.speed = 20; p.vx = 0;
    for (let i = 0; i < 60; i++) race.step(1 / 60, { ...GAS, steer: 0 });
    expect(p.state).not.toBe('crash');
  });
});

describe('starting weapons', () => {
  it('you start with a club; few rivals are armed on level 1, more later', async () => {
    const { Race } = await import('../src/game/race.js');
    const { TRACKS } = await import('../src/core/data.js');
    const armed = (level) => {
      let n = 0, races = 60;
      for (let i = 0; i < races; i++) {
        const r = new Race(TRACKS[i % TRACKS.length], { seed: 100 + i, level });
        expect(r.player.weapon).toBe('club');
        n += r.riders.filter((o) => o !== r.player && o.weapon).length;
      }
      return n / races;
    };
    const l1 = armed(1), l5 = armed(5);
    expect(l1).toBeGreaterThan(1.3); expect(l1).toBeLessThan(2.8);
    expect(l5).toBeGreaterThan(5); expect(l5).toBeLessThan(6.6);
  });
});
