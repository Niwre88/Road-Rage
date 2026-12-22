import { describe, it, expect } from 'vitest';
import { buildTrack } from '../src/track/track.js';
import { BIKES, TRACKS, RIVALS, makeSegments } from '../src/core/data.js';
import { createRider, stepRider, topSpeedOf, cornerSpeed, cornerWarning } from '../src/game/rider.js';
import { crash, updateCrash, findTarget, findKickTarget, resolvePunch, SAFE_TIME } from '../src/game/combat.js';
import { aiInput, makeBrain } from '../src/game/ai.js';
import { Race } from '../src/game/race.js';
import { mulberry32 } from '../src/core/rng.js';

const DT = 1 / 60;
const IN = (o = {}) => ({ throttle: 0, brake: 0, steer: 0, punch: 0, ...o });
const GAS = IN({ throttle: 1 });
const FLAT = [{ len: 3000, curve: 0, hill: 0 }];
const bend = buildTrack({ segments: [{ len: 5000, curve: 0.01, hill: 0 }] });
const straight = buildTrack({ segments: FLAT });
const mkRace = (o = {}) => {
  const race = new Race(TRACKS[0], { level: 1, bike: BIKES[0], seed: 7, segments: FLAT, traffic: false, police: false, weather: 'clear', ...o });
  race.countdown = 0;
  return race;
};
const rider = (o = {}) => createRider({ id: 0, name: 'P', bike: BIKES[0], s: 2500, x: 0, ...o });
// leaves only the player and the given rivals on the road, the others far behind
const isolate = (race, ...keep) => { for (const r of race.riders) if (r !== race.player && !keep.includes(r)) { r.s = 5; r.ai = null; r.puppet = true; } };

describe('corner grip', () => {
  it('below the corner speed the line can be held, far above it the bike runs wide', () => {
    const slow = rider(), fast = rider({ bike: BIKES[5] });
    slow.speed = cornerSpeed(slow, 0.01) * 0.9;
    fast.speed = cornerSpeed(fast, 0.01) * 1.5;
    for (let i = 0; i < 60; i++) { stepRider(slow, IN({ steer: 1 }), bend, DT); stepRider(fast, IN({ steer: 1, throttle: 1 }), bend, DT); }
    expect(slow.x).toBeGreaterThan(1);
    expect(slow.slide).toBe(0);
    expect(fast.slide).toBeGreaterThan(0.8);
    expect(fast.x).toBeLessThan(-0.5);
  });
  it('rain lowers the corner speed, tyres raise it, straights have no limit', () => {
    const dry = rider(), wet = rider(), tuned = rider();
    wet.grip = 0.8; tuned.tune = { engine: 0, brakes: 0, tyres: 3 };
    expect(cornerSpeed(wet, 0.01)).toBeLessThan(cornerSpeed(dry, 0.01) * 0.95);
    expect(cornerSpeed(tuned, 0.01)).toBeGreaterThan(cornerSpeed(dry, 0.01));
    expect(cornerSpeed(dry, 0)).toBe(Infinity);
  });
  it('level 1 is more forgiving than level 5', () => {
    const a = mkRace({ level: 1 }).player, b = mkRace({ level: 5 }).player;
    expect(cornerSpeed(a, 0.01)).toBeGreaterThan(cornerSpeed(b, 0.01));
  });
  it('warns in time before a bend that is too fast, and not when the speed is fine', () => {
    const track = buildTrack({ segments: [{ len: 600, curve: 0, hill: 0 }, { len: 400, curve: -0.014, hill: 0 }] });
    const r = rider({ bike: BIKES[5], s: 100 });
    r.speed = 75;
    expect(cornerWarning(r, track)).toBeNull();
    let w = null;
    while (r.s < 700 && !w) { r.s += 2; w = cornerWarning(r, track); }
    expect(w.dir).toBe(-1);
    // full braking from the moment of the warning is enough
    for (let i = 0; i < 60 * 12 && r.s < 800; i++) stepRider(r, IN({ brake: r.speed > w.speed ? 1 : 0, throttle: r.speed < w.speed - 2 ? 0.5 : 0, steer: -0.5 }), track, DT);
    expect(r.slide).toBeLessThan(0.3);
    r.s = 100; r.speed = 30;
    while (r.s < 900) { expect(cornerWarning(r, track)).toBeNull(); r.s += 10; }
  });
  it('computer riders brake for bends and get round every track without sliding off', () => {
    for (const def of TRACKS) for (const level of [1, 5]) {
      const race = new Race(def, { level, seed: 11, traffic: false, police: false, weather: 'rain' });
      race.countdown = 0;
      const solo = race.riders.find((r) => r.ai);
      let off = 0, n = 0;
      solo.bike = BIKES[level === 5 ? 5 : 1]; solo.s = 40;
      race.player.s = 0;
      while (solo.s < race.finishS && n++ < 60 * 200) {
        race.riders.forEach((r) => { if (r !== solo) r.s = 0; });
        stepRider(solo, aiInput(solo, { ...race, riders: [solo], player: null, pickups: [], roadblocks: [], rng: race.rng, track: race.track, finishS: race.finishS }, DT), race.track, DT);
        if (solo.offroad) off++;
      }
      expect(solo.s, def.id).toBeGreaterThanOrEqual(race.finishS);
      expect(off / n, `${def.id} L${level}`).toBeLessThan(0.01);
    }
  });
});

describe('slipstream', () => {
  const setup = (dx) => {
    const race = mkRace();
    const p = race.player, lead = race.riders.find((r) => r.ai);
    isolate(race, lead);
    lead.ai = null; lead.puppet = true;
    p.s = 500; p.x = 2; p.speed = 48; lead.s = 509; lead.x = 2 + dx; lead.speed = 48;
    for (let i = 0; i < 60; i++) { lead.s = p.s + 9; race.step(DT, GAS); }
    return { race, p, lead };
  };
  it('builds up right behind another rider and raises the top speed', () => {
    const { p } = setup(0);
    expect(p.draft).toBeGreaterThan(0.9);
    expect(topSpeedOf(p)).toBeGreaterThan(p.bike.topSpeed * 1.05);
  });
  it('does not work beside the rider in front', () => {
    expect(setup(3).p.draft).toBe(0);
  });
  it('carries on for a moment after pulling out, then fades', () => {
    const { race, p, lead } = setup(0);
    lead.x = -6;
    const step = (n) => { for (let i = 0; i < n; i++) { lead.s = p.s + 9; race.step(DT, GAS); } };
    step(20); expect(p.draft).toBeGreaterThan(0.5);
    step(120); expect(p.draft).toBe(0);
  });
});

describe('near misses', () => {
  const pass = (gap, o = {}) => {
    const race = mkRace({ traffic: true });
    const p = race.player;
    isolate(race);
    race.traffic.update = function (dt) { for (const c of this.cars) c.s += c.dir * c.speed * dt; };
    p.s = 500; p.x = 1; p.speed = 45; p.nitro = 0.2;
    race.traffic.cars = [{ id: 1, s: 560, x: p.x - 0.925 - gap, lane: 0, dir: -1, kind: 'car', len: 4.4, width: 1.85, speed: 22, baseSpeed: 22, honkT: 9, brakeT: 0, ...o }];
    const events = [];
    for (let i = 0; i < 90; i++) { race.step(DT, GAS); events.push(...race.drainEvents()); }
    return { p, near: events.filter((e) => e.type === 'nearMiss') };
  };
  it('squeezing past oncoming traffic fills the nitro tank once', () => {
    const { p, near } = pass(0.7);
    expect(p.state).toBe('ride');
    expect(near.length).toBe(1);
    expect(near[0].oncoming).toBe(true);
    expect(p.nitro).toBeGreaterThan(0.3);
  });
  it('gives nothing with plenty of room, for a crash or for parked cars', () => {
    expect(pass(2.5).near.length).toBe(0);
    const hit = pass(0);
    expect(hit.p.state).toBe('crash');
    expect(hit.near.length).toBe(0);
    expect(pass(0.7, { parked: true, speed: 0 }).near.length).toBe(0);
  });
});

describe('jumps', () => {
  const hump = buildTrack({ segments: [{ len: 200, curve: 0, hill: 0 }, { len: 40, curve: 0, hill: 2.4 }, { len: 40, curve: 0, hill: -2.4 }, { len: 600, curve: 0, hill: 0 }] });
  const ride = (speed, track = hump) => {
    const r = rider({ s: 150, bike: BIKES[5] });
    r.speed = speed;
    let maxAir = 0, landed = 0, airT = 0;
    while (r.s < 600) {
      stepRider(r, IN({ throttle: r.speed < speed ? 1 : 0, steer: 0 }), track, DT);
      maxAir = Math.max(maxAir, r.air); if (r.air > 0.1) airT += DT;
      if (r.landed) landed++;
    }
    return { r, maxAir, landed, airT };
  };
  it('takes off over a crest at speed and lands again', () => {
    const j = ride(50);
    expect(j.maxAir).toBeGreaterThan(0.3);
    expect(j.maxAir).toBeLessThan(2.5);
    expect(j.landed).toBe(1);
    expect(j.r.air).toBe(0);
  });
  it('stays on the ground when riding slowly or on flat road', () => {
    expect(ride(22).maxAir).toBeLessThan(0.05);
    expect(ride(80, straight).maxAir).toBe(0);
  });
  it('a big hill never launches the bike absurdly high or long', () => {
    for (const def of TRACKS) {
      const track = buildTrack({ segments: makeSegments(def, 5) });
      const r = rider({ s: 40, bike: BIKES[5] });
      let t = 0, longest = 0, maxAir = 0;
      while (r.s < track.length - 50) {
        r.x = 0; r.vx = 0; r.speed = 85;
        stepRider(r, GAS, track, DT);
        t = r.air > 0.12 ? t + DT : 0;
        longest = Math.max(longest, t); maxAir = Math.max(maxAir, r.air);
      }
      expect(maxAir, def.id).toBeLessThan(3.2);
      expect(longest, def.id).toBeLessThan(2);
    }
  });
  it('there is no steering or braking in the air', () => {
    const r = rider({ s: 150, bike: BIKES[5] });
    r.speed = 60;
    while (r.air < 0.3) stepRider(r, GAS, hump, DT);
    const v = r.speed, x = r.x;
    for (let i = 0; i < 10; i++) stepRider(r, IN({ brake: 1, steer: 1 }), hump, DT);
    expect(v - r.speed).toBeLessThan(0.6);
    expect(Math.abs(r.x - x)).toBeLessThan(0.3);
  });
  it('every track has at least one crest that lifts the starter bike', () => {
    for (const def of TRACKS) for (let level = 1; level <= 5; level++) {
      const track = buildTrack({ segments: makeSegments(def, level) });
      const r = rider({ s: 40 });
      let hops = 0;
      while (r.s < track.length - 50) { r.x = 0; r.vx = 0; r.speed = 48; stepRider(r, GAS, track, DT); if (r.landed && r.landed.airT > 0.25) hops++; }
      expect(hops, `${def.id} L${level}`).toBeGreaterThan(0);
    }
  });
});

describe('protection after a crash', () => {
  const fallen = () => {
    const r = rider({ s: 300, isPlayer: true });
    crash(r, 'car');
    while (!updateCrash(r, straight, 0.1));
    return r;
  };
  it('nobody can hit or kick a rider who just got back on', () => {
    const r = fallen(), foe = rider({ id: 1, s: r.s, x: r.x - 1.2 });
    expect(r.safeT).toBeCloseTo(SAFE_TIME);
    expect(findTarget(foe, 1, [r, foe])).toBeNull();
    expect(findKickTarget(foe, 1, [r, foe])).toBeNull();
    for (let i = 0; i < 60 * (SAFE_TIME + 0.1); i++) stepRider(r, IN(), straight, DT);
    foe.s = r.s; foe.x = r.x - 1.2;
    expect(findTarget(foe, 1, [r, foe])).toBe(r);
  });
  it('swinging gives the protection up', () => {
    const r = fallen();
    stepRider(r, IN({ punch: 1 }), straight, DT);
    expect(r.safeT).toBe(0);
  });
  it('traffic passes through until the bike is clear, then hits again', () => {
    const race = mkRace({ traffic: true });
    const p = race.player;
    isolate(race);
    const car = { id: 1, s: 502, x: 2, lane: 2, dir: 1, kind: 'car', len: 4.4, width: 1.85, speed: 0, baseSpeed: 0, honkT: 9, brakeT: 0 };
    race.traffic.update = () => {}; race.traffic.cars = [car];
    p.s = 500; p.x = 2; p.safeT = 0.3;
    for (let i = 0; i < 60; i++) race.step(DT, IN());
    expect(p.state).toBe('ride');
    car.s = 700; race.step(DT, IN());
    for (let i = 0; i < 30; i++) race.step(DT, IN());
    car.s = p.s + 1; race.step(DT, IN());
    expect(p.state).toBe('crash');
  });
});

describe('police arrest', () => {
  const caught = (level = 3) => {
    const race = mkRace({ level, police: true });
    const p = race.player;
    isolate(race);
    race.copTimer = 1e9; race.blockTimer = 1e9;
    p.s = 500; p.x = 2; p.speed = 40;
    const cop = race.spawnCop(p.s - 9);
    crash(p, 'car');
    return { race, p, cop };
  };
  const run = (race, input, secs) => { for (let i = 0; i < 60 * secs && !race.result; i++) race.step(DT, input); };
  it('a crash next to the police is not the end yet', () => {
    const { race } = caught();
    run(race, IN(), 1);
    expect(race.result).toBeNull();
    expect(race.arrest).toBeGreaterThan(0.1);
  });
  it('staying put gets you arrested, with a fine', () => {
    for (const level of [2, 5]) {
      const { race } = caught(level);
      run(race, IN(), 8);
      expect(race.result?.busted).toBe(true);
      expect(race.result.fine).toBeGreaterThan(0);
    }
  });
  it('lying around after a very fast crash is no way out either', () => {
    const race = mkRace({ level: 5, police: true, bike: BIKES[5], segments: [{ len: 5000, curve: 0, hill: 0 }] });
    const p = race.player;
    isolate(race);
    race.copTimer = 1e9; race.blockTimer = 1e9;
    p.s = 500; p.x = 2; p.speed = 60;
    race.spawnCop(p.s - 12);
    crash(p, 'car');
    run(race, IN(), 10);
    expect(race.result?.busted).toBe(true);
  });
  it('getting away quickly shakes them off', () => {
    const { race, p } = caught(2);
    run(race, GAS, 12);
    expect(race.result).toBeNull();
    expect(p.speed).toBeGreaterThan(20);
  });
  it('no arrest without police close by', () => {
    const { race, cop } = caught();
    cop.s = 300; cop.puppet = true; cop.speed = 0;
    run(race, IN(), 7);
    expect(race.result).toBeNull();
    expect(race.arrest).toBe(0);
  });
});

describe('rival styles', () => {
  const duel = (style, o = {}) => {
    const race = mkRace(o);
    const p = race.player, r = race.riders.find((q) => q.ai);
    isolate(race, r);
    r.style = style; r.ai = makeBrain({ skill: 0.7, aggression: 0.8 }, race.rng); r.weapon = null;
    p.s = 500; p.x = 2; p.speed = 40; r.s = 500; r.x = -1.5; r.speed = 40; r.health = r.maxHealth = 1e6; p.health = p.maxHealth = 1e6;
    return { race, p, r };
  };
  const run = (d, secs, each = () => {}) => {
    const ev = [];
    for (let i = 0; i < 60 * secs; i++) {
      d.race.step(DT, IN({ throttle: d.p.speed < 40 ? 1 : 0, steer: Math.max(-1, Math.min(1, (2 - d.p.x) * 0.5)) }));
      if (d.p.state === 'crash' || d.r.state === 'crash') { d.p.state = d.r.state = 'ride'; d.p.speed = d.r.speed = 40; }
      d.r.s = Math.max(d.p.s - 12, Math.min(d.p.s + 12, d.r.s));
      each(); ev.push(...d.race.drainEvents());
    }
    return ev;
  };
  it('every rival has a style and all styles are used', () => {
    const styles = new Set(RIVALS.map((r) => r.style));
    expect([...styles].sort()).toEqual(['blocker', 'brawler', 'kicker', 'rammer', 'runner', 'thief']);
    const race = mkRace();
    for (const r of race.riders) if (!r.isPlayer) expect(r.style).toBe(RIVALS.find((q) => q.name === r.name).style);
  });
  it('a rammer rides into you, a brawler does not', () => {
    const rams = (style) => { const d = duel(style); return run(d, 20).filter((e) => e.type === 'ram' && e.target === d.p).length; };
    expect(rams('rammer')).toBeGreaterThan(1);
    expect(rams('brawler')).toBe(0);
  });
  it('a runner keeps his distance and hardly fights', () => {
    const d = duel('runner');
    let close = 0, n = 0;
    const ev = run(d, 15, () => { n++; if (Math.abs(d.r.x - d.p.x) < 2) close++; });
    expect(close / n).toBeLessThan(0.15);
    expect(ev.filter((e) => e.type === 'swing' && e.rider === d.r).length).toBeLessThan(3);
  });
  it('a kicker kicks more than he punches', () => {
    const ev = run(duel('kicker'), 40);
    const kicks = ev.filter((e) => e.type === 'kickSwing').length, punches = ev.filter((e) => e.type === 'swing').length;
    expect(kicks).toBeGreaterThan(punches);
  });
  it('a blocker moves in front of you, but opens the door from time to time', () => {
    const d = duel('blocker');
    let front = 0, n = 0;
    run(d, 27, () => { d.r.s = d.p.s + 11; n++; if (Math.abs(d.r.x - d.p.x) < 1) front++; });
    expect(front / n).toBeGreaterThan(0.3);
    expect(front / n).toBeLessThan(0.85);
  });
  it('a thief starts unarmed, takes your weapon at most once and gives it up when you hit him', () => {
    const rng = mulberry32(3);
    const me = rider({ s: 100, x: 1.3, isPlayer: true }), th = rider({ id: 1, s: 100, x: 0 });
    th.style = 'thief'; th.ai = {}; me.weapon = 'bat'; me.health = th.health = 1e6;
    let res;
    for (let i = 0; i < 60 && me.weapon; i++) res = resolvePunch(th, 1, [me, th], rng);
    expect(res.stolen).toBe(true);
    expect(th.weapon).toBe('bat');
    expect(me.weapon).toBeNull();
    const back = resolvePunch(me, -1, [me, th], rng);
    expect(back.recovered).toBe(true);
    expect(me.weapon).toBe('bat');
    for (let i = 0; i < 100; i++) resolvePunch(th, 1, [me, th], rng);
    expect(me.weapon).toBe('bat');
    for (let seed = 0; seed < 12; seed++) for (const r of mkRace({ level: 5, seed }).riders) if (r.style === 'thief') expect(r.weapon).toBeNull();
  });
});

describe('online state', () => {
  it('jump height and crash protection travel with the snapshot and the local state', () => {
    const host = mkRace(), client = mkRace();
    const r = host.riders.find((q) => q.ai);
    r.air = 0.8; r.safeT = 1.5;
    client.net = 'client';
    client.applySnapshot(host.snapshot());
    expect(client.byId(r.id).safeT).toBeCloseTo(1.5);
    expect(client.byId(r.id).net.air).toBeCloseTo(0.8);
    client.player.safeT = 1.2; client.player.air = 0.4;
    expect(client.localState()).toMatchObject({ safeT: 1.2, air: 0.4 });
  });
});

describe('online theft', () => {
  it('a stolen weapon is gone on the client and announced as theft', () => {
    const client = mkRace();
    client.net = 'client';
    const thief = client.riders.find((r) => r.ai);
    client.player.weapon = 'bat';
    client.drainEvents();
    client.applyNetHit({ a: thief.id, b: client.player.id, dmg: 5, side: 1, ko: false, taken: 'bat', st: 1 });
    expect(client.player.weapon).toBeNull();
    expect(client.drainEvents().find((e) => e.type === 'hit')).toMatchObject({ stolen: true, recovered: false });
  });
});

describe('replay', () => {
  it('records jump height and crash protection', async () => {
    const { Recorder } = await import('../src/game/replay.js');
    const race = mkRace();
    const rec = new Recorder(race);
    race.time = 1; race.player.air = 0.9; race.player.safeT = 1; rec.capture();
    race.time = 1.1; race.player.air = 0.5; rec.capture();
    race.player.air = 0; race.player.safeT = 0;
    rec.apply(1.05, { cops: new Map(), cars: new Map() });
    expect(race.player.air).toBeCloseTo(0.7);
    expect(race.player.safeT).toBeCloseTo(1);
  });
});
