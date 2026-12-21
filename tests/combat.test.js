import { describe, it, expect } from 'vitest';
import { buildTrack } from '../src/track/track.js';
import { BIKES } from '../src/core/data.js';
import { createRider } from '../src/game/rider.js';
import { findTarget, resolvePunch, crash, updateCrash, CRASH_TIME, WEAPONS, RIVAL_WEAPONS, cooldownOf } from '../src/game/combat.js';
import { Race } from '../src/game/race.js';
import { TRACKS } from '../src/core/data.js';
import { mulberry32 } from '../src/core/rng.js';

const track = buildTrack({ segments: [{ len: 3000, curve: 0, hill: 0 }] });
const mk = (id, s, x) => createRider({ id, name: 'R' + id, bike: BIKES[0], s, x });

describe('combat', () => {
  it('finds no target out of range', () => {
    const a = mk(0, 100, 0);
    expect(findTarget(a, 1, [a, mk(1, 104, 1.2)])).toBeNull();   // too far ahead
    expect(findTarget(a, 1, [a, mk(1, 100, 4)])).toBeNull();     // too far sideways
    expect(findTarget(a, 1, [a, mk(1, 100, -1.2)])).toBeNull();  // wrong side
  });
  it('finds a target on the punched side', () => {
    const a = mk(0, 100, 0), b = mk(1, 101, 1.3);
    expect(findTarget(a, 1, [a, b])).toBe(b);
  });
  it('a hit reduces health', () => {
    const a = mk(0, 100, 0), b = mk(1, 100.5, -1.4);
    const res = resolvePunch(a, -1, [a, b], mulberry32(1));
    expect(res.target).toBe(b);
    expect(b.health).toBeLessThan(100);
    expect(b.health).toBe(100 - res.damage);
  });
  it('health <= 0 knocks the target off its bike and counts a knockout', () => {
    const a = mk(0, 100, 0), b = mk(1, 100, 1.2);
    b.health = 3;
    const res = resolvePunch(a, 1, [a, b], mulberry32(2));
    expect(res.knockedOut).toBe(true);
    expect(b.state).toBe('crash');
    expect(a.knockouts).toBe(1);
  });
  it('knocking out an armed rider takes the weapon', () => {
    const a = mk(0, 100, 0), b = mk(1, 100, 1.2);
    b.health = 1; b.weapon = 'club';
    const res = resolvePunch(a, 1, [a, b], mulberry32(3));
    expect(res.weaponTaken).toBe('club');
    expect(a.weapon).toBe('club');
    expect(b.weapon).toBeNull();
  });
  it('weapons hit harder than fists', () => {
    let fist = 0, club = 0;
    for (let i = 0; i < 20; i++) {
      const a = mk(0, 100, 0), b = mk(1, 100, 1.2), c = mk(2, 100, 0), d = mk(3, 100, 1.2);
      c.weapon = 'club';
      fist += resolvePunch(a, 1, [a, b], mulberry32(i)).damage;
      club += resolvePunch(c, 1, [c, d], mulberry32(i)).damage;
    }
    expect(club).toBeGreaterThan(fist * 1.4);
  });
  it('a crashed rider gets back on after CRASH_TIME, on the road, at standstill', () => {
    const r = mk(0, 100, track.halfWidth + 6);
    r.speed = 40;
    crash(r, 'car');
    expect(r.state).toBe('crash');
    for (let t = 0; t < CRASH_TIME - 0.1; t += 1 / 60) updateCrash(r, track, 1 / 60);
    expect(r.state).toBe('crash');
    for (let t = 0; t < 0.3; t += 1 / 60) updateCrash(r, track, 1 / 60);
    expect(r.state).toBe('ride');
    expect(r.speed).toBe(0);
    expect(Math.abs(r.x)).toBeLessThanOrEqual(track.halfWidth);
    expect(r.bikeDamage).toBeGreaterThan(0);
    expect(r.s).toBeGreaterThan(100);
  });

  it('every weapon reaches farther and hits harder than the fist', () => {
    for (const [k, w] of Object.entries(WEAPONS)) {
      expect(w.name.length).toBeGreaterThan(2);
      if (k === 'none') continue;
      expect(w.reach).toBeGreaterThan(WEAPONS.none.reach);
      expect(w.damage[0]).toBeGreaterThan(WEAPONS.none.damage[1]);
    }
    expect(WEAPONS.bat.reach).toBeGreaterThanOrEqual(2.9);
    expect(WEAPONS.pipe.reach).toBeGreaterThanOrEqual(2.9);
    for (const k of ['club', 'chain', 'bat', 'pipe', 'crowbar']) expect(RIVAL_WEAPONS).toContain(k);
  });
  it('heavy weapons have a longer cooldown than fists', () => {
    expect(cooldownOf({ weapon: null })).toBe(0.5);
    expect(cooldownOf({ weapon: 'pipe' })).toBeGreaterThan(cooldownOf({ weapon: 'chain' }));
  });
  it('a chain reaches a rider the fist cannot', () => {
    const a = mk(0, 100, 0), b = mk(1, 100, 2.9);
    expect(findTarget(a, 1, [a, b])).toBeNull();
    a.weapon = 'chain';
    expect(findTarget(a, 1, [a, b])).toBe(b);
  });
  it('an unarmed hit on a swinging armed rider can snatch the weapon', () => {
    let snatched = 0;
    for (let i = 0; i < 200; i++) {
      const a = mk(0, 100, 0), b = mk(1, 100, 1.2);
      b.weapon = 'bat'; b.punchT = 0.2; b.punchSide = -1;
      const res = resolvePunch(a, 1, [a, b], mulberry32(i));
      if (res.weaponTaken) { snatched++; expect(a.weapon).toBe('bat'); expect(b.weapon).toBeNull(); }
    }
    expect(snatched).toBeGreaterThan(30);
    expect(snatched).toBeLessThan(170);
  });
  it('no snatching from a rider who is not swinging (unless knocked out)', () => {
    for (let i = 0; i < 50; i++) {
      const a = mk(0, 100, 0), b = mk(1, 100, 1.2);
      b.weapon = 'bat';
      expect(resolvePunch(a, 1, [a, b], mulberry32(i)).weaponTaken).toBeNull();
    }
  });
  it('a few rivals carry weapons on level 1', () => {
    let armed = 0, total = 0;
    for (let seed = 1; seed <= 20; seed++) {
      const race = new Race(TRACKS[0], { level: 1, bike: 'falke', seed });
      for (const r of race.riders) if (!r.isPlayer && !r.isCop) { total++; if (r.weapon) armed++; }
    }
    expect(armed / total).toBeGreaterThan(0.15);
    expect(armed / total).toBeLessThan(0.45);
  });
});
