import { describe, it, expect } from 'vitest';
import { resolvePunch, aimAt } from '../src/game/combat.js';
import { createRider, stepRider } from '../src/game/rider.js';
import { BIKES, TRACKS } from '../src/core/data.js';
import { Race } from '../src/game/race.js';
import { mulberry32 } from '../src/core/rng.js';

const mk = (id, s, x, isPlayer = false) => {
  const r = createRider({ id, name: 'r' + id, bike: BIKES[0], s, x, isPlayer });
  if (!isPlayer) r.ai = {};
  return r;
};

describe('fair fights', () => {
  it('your punch reaches a rider a little ahead that a computer rider would miss', () => {
    const me = mk(0, 100, 0, true), cpu = mk(2, 100, 0), t = mk(1, 103, 1.6);
    expect(aimAt(me, 1, [me, t])).toBeTruthy();
    expect(aimAt(cpu, 1, [cpu, t])).toBeNull();
  });
  it('your swing turns to the side where the rival is', () => {
    const me = mk(0, 100, 0, true), t = mk(1, 100.5, -1.4);
    const res = resolvePunch(me, 1, [me, t], mulberry32(1));
    expect(res.target).toBe(t);
    expect(res.side).toBe(-1);
  });
  it('computer riders miss you sometimes', () => {
    let miss = 0;
    const rng = mulberry32(5);
    for (let i = 0; i < 400; i++) {
      const me = mk(0, 100, 1.3, true), cpu = mk(1, 100, 0);
      if (resolvePunch(cpu, 1, [me, cpu], rng, { dodge: 0.35 }).miss) miss++;
    }
    expect(miss / 400).toBeGreaterThan(0.25);
    expect(miss / 400).toBeLessThan(0.45);
  });
  it('a computer rider cannot snatch your weapon, only a K.O. takes it', () => {
    const rng = mulberry32(9);
    for (let i = 0; i < 200; i++) {
      const me = mk(0, 100, 1.3, true), cpu = mk(1, 100, 0);
      me.weapon = 'bat'; me.punchT = 0.3; cpu.weapon = null;
      const res = resolvePunch(cpu, 1, [me, cpu], rng);
      if (me.health > 0) expect(me.weapon).toBe('bat');
      if (res && res.weaponTaken) expect(res.knockedOut).toBe(true);
    }
  });
  it('nitro refills by itself while riding', () => {
    const race = new Race(TRACKS[0], { seed: 2, traffic: false, police: false });
    const p = race.player;
    race.countdown = 0; p.nitro = 0;
    for (let i = 0; i < 60 * 10; i++) stepRider(p, { throttle: 1, brake: 0, steer: 0 }, race.track, 1 / 60);
    expect(p.nitro).toBeGreaterThan(0.2);
    expect(p.nitro).toBeLessThan(0.3);
  });
});
