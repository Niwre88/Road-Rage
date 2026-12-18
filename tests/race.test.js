import { describe, it, expect } from 'vitest';
import { TRACKS, BIKES } from '../src/core/data.js';
import { Race } from '../src/game/race.js';
import { crash } from '../src/game/combat.js';

const IDLE = { throttle: 0, brake: 0, steer: 0, punch: 0 };
const GAS = { throttle: 1, brake: 0, steer: 0, punch: 0 };
const mkRace = (o = {}) => new Race(TRACKS[0], { level: 1, bike: BIKES[0], seed: 7, segments: [{ len: 2000, curve: 0, hill: 0 }], traffic: false, police: false, ...o });
const skipCountdown = (race) => { while (race.countdown > 0) race.step(1 / 30, IDLE); };

describe('Race', () => {
  it('has 8 racers incl. the player and a countdown', () => {
    const race = mkRace();
    expect(race.riders.length).toBe(8);
    expect(race.riders.filter((r) => r.isPlayer).length).toBe(1);
    expect(race.countdown).toBeGreaterThan(0);
    const s0 = race.player.s;
    race.step(0.5, GAS);
    expect(race.player.s).toBe(s0);
  });
  it('standings: finished riders first by time, then by distance', () => {
    const race = mkRace();
    const [a, b, c, d] = race.riders;
    a.finished = true; a.finishTime = 60; b.finished = true; b.finishTime = 55;
    c.s = 900; d.s = 1200;
    const st = race.standings();
    expect(st[0]).toBe(b); expect(st[1]).toBe(a);
    expect(st.indexOf(d)).toBeLessThan(st.indexOf(c));
  });
  it('AI riders finish a 2 km race', () => {
    const race = mkRace();
    skipCountdown(race);
    for (let i = 0; i < 60 * 150 && race.riders.some((r) => !r.isPlayer && !r.finished); i++) race.step(1 / 60, GAS);
    expect(race.riders.filter((r) => !r.isPlayer && r.finished).length).toBe(7);
  });
  it('player crossing the finish while crashed yields exactly one result', () => {
    const race = mkRace();
    skipCountdown(race);
    const p = race.player;
    p.s = race.finishS - 3; p.speed = 40;
    crash(p, 'car');
    let finishEvents = 0;
    for (let i = 0; i < 120; i++) {
      race.step(1 / 60, IDLE);
      finishEvents += race.drainEvents().filter((e) => e.type === 'finish' && e.rider === p).length;
    }
    expect(race.result).not.toBeNull();
    expect(race.result.busted).toBe(false);
    expect(finishEvents).toBe(1);
    const first = race.result;
    race.step(1 / 60, GAS);
    expect(race.result).toBe(first);
  });
  it('crashing with police within 30 m gets the player busted', () => {
    const race = mkRace({ level: 3, police: true });
    skipCountdown(race);
    const p = race.player;
    p.s = 500; p.speed = 20;
    const cop = race.spawnCop(p.s - 20);
    cop.speed = 20;
    crash(p, 'car');
    race.step(1 / 60, IDLE);
    expect(race.result?.busted).toBe(true);
    expect(race.result.fine).toBeGreaterThan(0);
  });
  it('a wrecked bike ends the race for the player', () => {
    const race = mkRace();
    skipCountdown(race);
    race.player.bikeDamage = 95;
    crash(race.player, 'car');
    for (let i = 0; i < 60 * 4; i++) race.step(1 / 60, IDLE);
    expect(race.result?.wrecked).toBe(true);
  });
  it('traffic spawns around the player and moves', () => {
    const race = mkRace({ traffic: true, segments: undefined });
    skipCountdown(race);
    race.step(1 / 60, GAS);
    expect(race.traffic.cars.length).toBeGreaterThan(3);
    const c = race.traffic.cars[0], s0 = c.s;
    race.step(0.1, GAS);
    expect(c.s).not.toBe(s0);
  });
  it('guard rails: hard hit crashes, a light scrape just slides along', () => {
    const race = mkRace({ segments: [{ len: 200, curve: 0, hill: 0 }, { len: 300, curve: 0.009, hill: 0 }, { len: 500, curve: 0, hill: 0 }] });
    skipCountdown(race);
    const p = race.player;
    const hw = race.track.halfWidth;
    p.s = 350; p.x = -(hw + 1.2); p.speed = 40; p.vx = -6;
    race.step(1 / 60, { ...IDLE, steer: -1 });
    expect(p.state).toBe('crash');
    const race2 = mkRace({ segments: [{ len: 200, curve: 0, hill: 0 }, { len: 300, curve: 0.009, hill: 0 }, { len: 500, curve: 0, hill: 0 }] });
    skipCountdown(race2);
    const q = race2.player;
    q.s = 350; q.x = -(hw + 1.25); q.speed = 15; q.vx = -0.5;
    for (let i = 0; i < 30; i++) race2.step(1 / 60, IDLE);
    expect(q.state).toBe('ride');
    expect(q.x).toBeGreaterThanOrEqual(-(hw + 1.35));
  });
  it('has a run-out of at least 250 m road after the finish line', () => {
    const race = mkRace();
    expect(race.finishS).toBe(2000);
    expect(race.track.length - race.finishS).toBeGreaterThanOrEqual(250);
  });
  it('finished AI riders slow down in the run-out', () => {
    const race = mkRace();
    skipCountdown(race);
    for (let i = 0; i < 60 * 150 && race.riders.some((r) => !r.isPlayer && !r.finished); i++) race.step(1 / 60, GAS);
    for (let i = 0; i < 60 * 20; i++) race.step(1 / 60, GAS);
    for (const r of race.riders) expect(r.s).toBeLessThan(race.track.length);
  });
});
