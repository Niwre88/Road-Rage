// One race: riders, traffic, police, collisions, finish and result.
import { pickWeather, weatherOf } from './weather.js';
import { buildTrack } from '../track/track.js';
import { makeSegments, RIVALS, BIKES } from '../core/data.js';
import { mulberry32 } from '../core/rng.js';
import { createRider, stepRider, topSpeedOf, PUNCH_TIME, PUNCH_WINDUP, KICK_TIME, KICK_WINDUP } from './rider.js';
import { resolvePunch, resolveKick, crash, updateCrash, CRASH_TIME, RIVAL_WEAPONS, NITRO_GAIN } from './combat.js';

// Pickups every few hundred metres near the road edge: a weapon or a nitro can.
export function planPickups(track, finishS, rng, level = 1) {
  const out = [];
  for (let s = 260 + rng() * 200; s < finishS - 220; s += 230 + rng() * 260) {
    const side = rng() < 0.5 ? -1 : 1;
    const x = side * (track.halfWidth * (0.45 + rng() * 0.4));
    const kind = rng() < 0.5 ? 'nitro' : pickWeapon(rng, level);
    out.push({ i: out.length, s, x, kind, takenT: 0 });
  }
  return out;
}
const PICKUP_RESPAWN = 25;

// Light weapons early, heavy ones (pipe, crowbar) become common later.
function pickWeapon(rng, level) {
  const weights = { club: 3, chain: 3, bat: 2 + level * 0.3, pipe: 0.6 + level * 0.5, crowbar: 0.6 + level * 0.5 };
  let t = rng() * RIVAL_WEAPONS.reduce((a, k) => a + weights[k], 0);
  for (const k of RIVAL_WEAPONS) { t -= weights[k]; if (t <= 0) return k; }
  return 'club';
}
import { aiInput, makeBrain, ARREST_SPEED } from './ai.js';
import { Traffic } from './traffic.js';
import { planRoadside, railAt } from '../track/roadside.js';

const GRID_X = [-5.2, -1.8, 1.8, 5.2];
const OBSTACLE_X = 7; // metres beyond the asphalt where trees/rails start
// Arrest: a policeman within this range fills the meter while you are down or crawling along.
const ARREST_RANGE = 14;
const ARREST_STOPPED = 60;          // one who is pulling up nearby comes over on foot
const ARREST_GRACE = [3.4, 3, 2.5, 2.1, 1.8];   // s left to get away after getting back on, by level
// Slipstream: distance behind and beside the vehicle in front
const DRAFT = { min: 2, max: 17, lat: 1.2, build: 0.7, fade: 1.4 };
// Near miss: free space (m) beside a car that still counts, nitro for oncoming / same direction
const NEAR = { gap: 1.0, oncoming: 0.16, same: 0.07, minClosing: 12 };
const RAM = { push: 5, damage: 6, wait: 2.6 };
export const RUNOUT = 320;
const RAIL_X = 1.3; // guard rail distance beyond the asphalt edge

export class Race {
  constructor(trackDef, { level = 1, bike = BIKES[0], bikeDamage = 0, seed = Date.now() % 100000, segments, traffic = true, police = true, playerName = 'Du', weather = 'random', tune = null, paint = null, nemesis = null } = {}) {
    this.trackDef = trackDef;
    this.weather = pickWeather(weather, trackDef, seed, level);
    this.grip = weatherOf(this.weather).grip * (trackDef.grip || 1);
    this.level = level;
    this.rng = mulberry32(seed);
    const segs = segments || makeSegments(trackDef, level);
    this.finishS = segs.reduce((a, g) => a + g.len, 0);
    // straight run-out after the finish line so riders can slow down on real road
    this.track = buildTrack({ segments: [...segs, { len: RUNOUT, curve: 0, hill: 0 }] });
    this.roadside = planRoadside(this.track, trackDef, trackDef.seed || 1);
    this.time = 0;
    this.countdown = 3.5;
    this.lastCount = 4;
    this.events = [];
    this.result = null;
    this.police = [];
    this.policeEnabled = police && level >= 2;
    this.copTimer = 25 + this.rng() * 20;
    this.copSeq = 0;

    // Grid: 2 rows of 4; player in the second row.
    const rng = this.rng;
    let pool = [...RIVALS].sort(() => rng() - 0.5).slice(0, 7);
    // a rival who holds a grudge always turns up
    if (nemesis && !pool.some((p) => p.name === nemesis.name)) {
      const nm = RIVALS.find((p) => p.name === nemesis.name);
      if (nm) pool = [nm, ...pool.slice(0, 6)];
    }
    this.riders = [];
    this.arrest = 0;          // 0..1, 1 = busted
    let k = 0;
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 4; col++) {
        const s = 30 - row * 9 - (col % 2) * 2;
        const x = GRID_X[col];
        if (row === 1 && col === 2) {
          this.player = createRider({ id: 0, name: playerName, bike, s, x, isPlayer: true, color: 0xf5f5f5 });
          this.player.bikeDamage = bikeDamage;
          if (tune) this.player.tune = { ...tune };
          if (paint != null) this.player.paint = paint;
          this.player.weapon = 'club';   // nobody rides out bare-handed against an armed grid
          this.riders.push(this.player);
          continue;
        }
        const p = pool[k++];
        const bikeIdx = Math.max(0, Math.min(BIKES.length - 1, level - 2 + Math.floor(rng() * 3)));
        const r = createRider({ id: k, name: p.name, bike: BIKES[bikeIdx], s, x, color: p.color });
        r.ai = makeBrain({ ...p, skill: Math.min(1, p.skill * (0.85 + level * 0.05)) }, rng);
        if (nemesis && p.name === nemesis.name) { r.ai.grudge = nemesis.grudge; r.nemesis = true; if (!r.weapon) r.weapon = pickWeapon(rng, level + 1); }
        // armed at the start: about 2 of 7 rivals on level 1, one more per level (brawlers more often)
        if (rng() < Math.min(0.95, 0.12 + 0.14 * (level - 1) + p.weapon * 0.4)) r.weapon = pickWeapon(rng, level);
        r.style = p.style;
        if (r.style === 'thief') r.weapon = null;   // he wants yours
        this.riders.push(r);
      }
    }
    // bends forgive more on the first levels
    this.cornerHelp = [1.15, 1.07][level - 1] || 1;
    for (const r of this.riders) { r.grip = this.grip; r.cornerHelp = this.cornerHelp; }
    this.traffic = traffic ? new Traffic(rng, { density: (5 + level * 1.6) * (trackDef.traffic || 1), trackLength: this.finishS }) : null;
    if (this.traffic) this.traffic.update(0, this.player.s);
    // online: null (offline) | 'host' (authoritative) | 'client' (simulates only its own rider)
    this.net = null;
    this.outbox = [];
    this.hold = false;
    // weapons and nitro cans by the roadside (their own random stream so the rest of the race stays the same)
    this.pickups = planPickups(this.track, this.finishS, mulberry32((seed ^ 0x5eed) >>> 0), level);
    this.roadblocks = [];
    this.blockTimer = 40 + this.rng() * 30;
  }

  // ---------- online races ----------
  byId(id) { return this.riders.find((r) => r.id === id) || this.police.find((r) => r.id === id) || null; }

  // A grid slot driven by a person instead of the AI.
  makeHuman(id, { name, bike, color }) {
    const r = this.byId(id);
    r.ai = null; r.weapon = 'club'; r.human = true; r.style = null;
    r.name = name; r.bike = bike; r.color = color;
    return r;
  }

  // Which rider this machine controls (the camera, HUD and input follow it).
  setLocal(id) {
    for (const r of this.riders) r.isPlayer = r.id === id;
    this.player = this.byId(id);
    this.player.puppet = false;
  }

  // Riders whose movement comes from the network.
  setPuppet(r, on = true) { r.puppet = on; if (on) r.ai = null; }

  // Network state for a puppet: it dead-reckons from here and eases towards it.
  netUpdate(r, st, lock = false) {
    r.net = { s: st.s, x: st.x, speed: st.speed, air: st.air || 0, age: 0 };
    if (Math.abs(st.s - r.s) > 25 || !r.netInit) { r.s = st.s; r.x = st.x; r.netInit = true; }
    r.speed = st.speed; r.vx = st.vx ?? r.vx; r.lean = st.lean ?? r.lean; r.yaw = st.yaw ?? r.yaw;
    if (r.netLockT > 0 && !lock) return;   // the host just changed this rider (hit, crash, weapon): wait for the client to catch up
    if (st.state !== undefined) {
      const was = r.state;
      r.state = st.state;
      if (st.state === 'crash') {
        r.crashT = st.crashT; r.crashSide = st.crashSide; r.crashSpeed = st.crashSpeed;
        if (was !== 'crash' && this.net === 'client') this.emit('crash', { rider: r, cause: 'net' });
      }
    }
    if (st.health !== undefined) r.health = st.health;
    if (st.safeT !== undefined) r.safeT = st.safeT;
    if (st.weapon !== undefined) r.weapon = st.weapon;
    if (st.bikeDamage !== undefined) r.bikeDamage = st.bikeDamage;
    if (st.knockouts !== undefined) r.knockouts = st.knockouts;
    if (st.finished !== undefined && st.finished && !r.finished) { r.finished = true; r.finishTime = st.finishTime; r.place = st.place || r.place; }
    if (st.hitFlash) r.hitFlash = Math.max(r.hitFlash, st.hitFlash);
    // punches: the animation starts when the network says so (the host resolves the hit itself)
    if (st.punchT > 0 && r.punchT <= 0 && st.punchSide) {
      r.punchT = st.punchT; r.punchSide = st.punchSide; r.punchStarted = true; r.punchWind = 0;
    }
    if (st.kickT > 0 && r.kickT <= 0 && st.kickSide && this.net === 'client') {
      r.kickT = st.kickT; r.kickSide = st.kickSide; r.kickStarted = true; r.kickWind = 0;
    }
    if (st.boost !== undefined) r.boost = !!st.boost;
    if (st.nitro !== undefined) r.nitro = st.nitro;
  }

  // A punch thrown by a remote person (host side): resolved like any other once the wind-up is over.
  netPunch(r, side) {
    if (r.state !== 'ride' || r.punchT > 0) return;
    r.punchT = PUNCH_TIME; r.punchWind = PUNCH_WINDUP; r.punchSide = side; r.punchStarted = true;
  }

  stepPuppet(r, dt) {
    r.punchReady = false;
    r.lastHitT += dt;
    r.hitFlash = Math.max(0, r.hitFlash - dt);
    r.wobble = Math.max(0, r.wobble - dt * 1.5);
    r.netLockT = Math.max(0, (r.netLockT || 0) - dt);
    r.safeT = Math.max(0, r.safeT - dt);
    r.air += ((r.net ? r.net.air : 0) - r.air) * Math.min(1, 14 * dt);
    if (r.state === 'crash') r.crashT += dt;
    r.s += r.speed * dt;
    if (r.net) {
      r.net.age += dt;
      const ts = r.net.s + r.net.speed * Math.min(r.net.age, 0.5);
      r.s += (ts - r.s) * Math.min(1, 6 * dt);
      r.x += (r.net.x - r.x) * Math.min(1, 10 * dt);
    }
    if (r.punchT > 0) {
      r.punchT = Math.max(0, r.punchT - dt);
      if (r.punchWind > 0) { r.punchWind -= dt; if (r.punchWind <= 0) r.punchReady = true; }
      if (r.punchT === 0) r.punchSide = 0;
    }
    r.kickReady = false;
    if (r.kickT > 0) {
      r.kickT = Math.max(0, r.kickT - dt);
      if (r.kickWind > 0) { r.kickWind -= dt; if (r.kickWind <= 0) r.kickReady = true; }
      if (r.kickT === 0) r.kickSide = 0;
    }
  }

  // Positions people drive at: traffic is kept around each of them.
  focusS() {
    if (!this.net) return this.player.s;
    return this.riders.filter((r) => r.human || r.isPlayer).map((r) => r.s);
  }

  // Host: everything a client needs to draw the race.
  snapshot() {
    const R = (v) => Math.round(v * 100) / 100;
    const rider = (r) => ({
      id: r.id, s: R(r.s), x: R(r.x), speed: R(r.speed), vx: R(r.vx), lean: R(r.lean), yaw: R(r.yaw),
      state: r.state, crashT: R(r.crashT), crashSide: r.crashSide || 0, crashSpeed: R(r.crashSpeed || 0),
      punchT: R(r.punchT), punchSide: r.punchSide, kickT: R(r.kickT), kickSide: r.kickSide, boost: r.boost ? 1 : 0, nitro: R(r.nitro),
      weapon: r.weapon, health: Math.round(r.health), air: R(r.air), safeT: R(r.safeT),
      finished: r.finished, finishTime: R(r.finishTime), place: r.place, hitFlash: R(r.hitFlash), knockouts: r.knockouts,
    });
    return {
      t: 'snap', time: R(this.time), countdown: R(this.countdown),
      riders: this.riders.map(rider),
      cops: this.police.map(rider),
      cars: this.traffic ? this.traffic.cars.map((c) => ({ id: c.id, kind: c.kind, color: c.color, s: R(c.s), x: R(c.x), dir: c.dir, speed: R(c.speed), len: c.len, width: c.width, yaw: c.yaw, parked: c.parked ? 1 : 0, braking: c.braking ? 1 : 0 })) : [],
      pk: this.pickups.filter((p) => p.takenT > 0).map((p) => p.i),
      rb: this.roadblocks.map((b) => ({ s: R(b.s), gap: R(b.gap) })),
    };
  }

  // Client: take the host's view of everyone except ourselves.
  applySnapshot(m) {
    if (m.countdown > 0 && this.countdown > 0 && Math.abs(m.countdown - this.countdown) > 0.15) this.countdown = m.countdown;
    for (const st of m.riders) {
      const r = this.byId(st.id);
      if (!r) continue;
      if (r === this.player) { if (st.place) r.place = st.place; continue; }
      this.netUpdate(r, st, true);
    }
    // police come and go
    const seen = new Set();
    for (const st of m.cops) {
      seen.add(st.id);
      let c = this.police.find((o) => o.id === st.id);
      if (!c) {
        c = createRider({ id: st.id, name: 'Polizei', bike: BIKES[Math.min(BIKES.length - 1, this.level)], s: st.s, x: st.x, color: 0x1d3c8f });
        c.isCop = true; c.weapon = 'baton'; c.puppet = true; c.grip = this.grip;
        this.police.push(c);
        if (Math.abs(st.s - this.player.s) < 300) this.emit('cop', { rider: c });
      }
      this.netUpdate(c, st, true);
    }
    this.police = this.police.filter((c) => seen.has(c.id));
    // traffic: keep the objects (the renderer keys cars by id), ease them towards the host's
    if (this.traffic) {
      const old = new Map(this.traffic.cars.map((c) => [c.id, c]));
      this.traffic.cars = m.cars.map((n) => {
        const c = old.get(n.id);
        if (!c) return { ...n, lane: n.x, baseSpeed: n.speed, honkT: 0, brakeT: 0, netS: n.s, netAge: 0 };
        c.netS = n.s; c.netAge = 0; c.speed = n.speed; c.x = n.x; c.braking = n.braking;
        return c;
      });
    }
    if (m.pk) {
      const taken = new Set(m.pk);
      for (const p of this.pickups) {
        if (taken.has(p.i)) p.takenT = Math.max(p.takenT, 1);
        else if (p.takenT > 0 && p.takenT < PICKUP_RESPAWN - 2) p.takenT = 0;   // respawned on the host
      }
    }
    if (m.rb) this.roadblocks = m.rb;
  }

  // Client: what the host needs to know about our rider.
  localState() {
    const p = this.player, R = (v) => Math.round(v * 100) / 100;
    return {
      t: 'st', s: R(p.s), x: R(p.x), speed: R(p.speed), vx: R(p.vx), lean: R(p.lean), yaw: R(p.yaw),
      state: p.state, crashT: R(p.crashT), crashSide: p.crashSide || 0, crashSpeed: R(p.crashSpeed || 0),
      kickT: R(p.kickT), kickSide: p.kickSide, boost: p.boost ? 1 : 0, nitro: R(p.nitro), air: R(p.air), safeT: R(p.safeT),
      health: Math.round(p.health), weapon: p.weapon, bikeDamage: Math.round(p.bikeDamage), knockouts: p.knockouts,
      finished: p.finished, finishTime: R(p.finishTime), place: p.place, hitFlash: R(p.hitFlash),
    };
  }

  // Client: a hit the host resolved.
  applyNetHit(m) {
    const a = this.byId(m.a), b = this.byId(m.b);
    if (!a || !b) return;
    if (b === this.player) {
      b.health = m.ko ? 0 : Math.max(1, b.health - m.dmg);
      b.lastHitT = 0; b.hitFlash = 0.3;
      b.vx += m.side * (m.kick ? 6.5 : 2.6);
      b.wobble = Math.min(1, b.wobble + (m.kick ? 0.9 : 0.6));
      if (m.ko) crash(b, 'knockout', m.side);
      else if (m.fall) { crash(b, 'kick', m.side); this.emit('crash', { rider: b, cause: 'kick' }); }
      if (m.taken) b.weapon = null;
    } else b.hitFlash = 0.3;
    if (m.ram) { this.emit('ram', { attacker: a, target: b }); return; }
    if (a === this.player) {
      if (m.ko) a.knockouts++;
      if (m.taken) a.weapon = m.taken;
      a.nitro = Math.min(1, a.nitro + (m.ko ? NITRO_GAIN.ko : m.kick ? NITRO_GAIN.kick : NITRO_GAIN.hit));
    }
    this.emit('hit', { attacker: a, target: b, damage: m.dmg, knockedOut: m.ko, weaponTaken: m.taken || null, weapon: m.kick ? null : (m.taken || a.weapon), kick: !!m.kick, stolen: m.st === 1, recovered: m.st === 2 });
  }

  emit(type, data = {}) { this.events.push({ type, ...data }); }
  drainEvents() { const e = this.events; this.events = []; return e; }

  spawnCop(s) {
    const bike = BIKES[Math.min(BIKES.length - 1, this.level)];
    const cop = createRider({ id: 100 + this.copSeq++, name: 'Polizei', bike, s, x: -1.8, color: 0x1d3c8f });
    cop.ai = makeBrain({ skill: 0.9, aggression: 1, cop: true }, this.rng);
    cop.isCop = true;
    cop.grip = this.grip; cop.cornerHelp = this.cornerHelp;
    cop.tune = { engine: 0, brakes: 6, tyres: 0 };   // stops hard for an arrest
    cop.weapon = 'baton';
    cop.speed = this.player.speed;
    this.police.push(cop);
    this.emit('cop', { rider: cop });
    return cop;
  }

  standings() {
    return [...this.riders].sort((a, b) => {
      if (a.finished && b.finished) return a.finishTime - b.finishTime;
      if (a.finished) return -1;
      if (b.finished) return 1;
      return b.s - a.s;
    });
  }

  placeOf(r) { return this.standings().indexOf(r) + 1; }

  playerAutopilot() {
    const p = this.player;
    const target = p.finished ? Math.max(0, 18 * (1 - (p.s - this.finishS) / 220)) : 18;
    return { throttle: p.speed < target ? 0.6 : 0, brake: p.speed > target + 3 ? 0.5 : 0, steer: Math.max(-1, Math.min(1, (3.5 - p.x) * 0.3)), punch: 0 };
  }

  endRace(extra) {
    if (this.result) return;
    const p = this.player;
    this.result = {
      place: extra.place ?? this.placeOf(p),
      time: this.time,
      busted: false, fine: 0, wrecked: false,
      bikeDamage: Math.round(p.bikeDamage),
      knockouts: p.knockouts,
      ...extra,
    };
    this.emit('result', { result: this.result });
  }

  step(dt, playerInput) {
    if (this.hold) return;   // online: waiting until everyone has loaded
    if (this.countdown > 0) {
      this.countdown -= dt;
      const c = Math.ceil(this.countdown);
      if (c < this.lastCount && c >= 0) { this.lastCount = c; this.emit('count', { n: c }); }
      if (this.countdown <= 0) this.emit('go');
      return;
    }
    this.time += dt;
    const track = this.track;
    const all = this.police.length ? [...this.riders, ...this.police] : this.riders;

    for (const r of all) {
      if (r.puppet) {
        this.stepPuppet(r, dt);
        if (r.punchStarted) { r.punchStarted = false; this.emit('swing', { rider: r, side: r.punchSide }); }
        if (r.punchReady && this.net === 'host') this.resolveHit(r, all);
        if (r.kickStarted) { r.kickStarted = false; this.emit('kickSwing', { rider: r, side: r.kickSide }); }
        if (r.kickReady && this.net === 'host') this.resolveKickHit(r, all);
        continue;
      }
      if (r.state === 'crash') {
        if (updateCrash(r, track, dt) && r.isPlayer) this.emit('remount', { rider: r });
      } else {
        let input;
        if (r.isPlayer) input = this.result ? this.playerAutopilot() : playerInput;
        else input = aiInput(r, this, dt);
        this.updateDraft(r, all, dt);
        stepRider(r, input, track, dt);
        if (r.punchStarted) {
          this.emit('swing', { rider: r, side: r.punchSide });
          if (this.net === 'client' && r.isPlayer) this.outbox.push({ t: 'punch', side: r.punchSide });
        }
        if (r.punchReady && this.net !== 'client') this.resolveHit(r, all);
        if (r.kickStarted) {
          this.emit('kickSwing', { rider: r, side: r.kickSide });
          if (this.net === 'client' && r.isPlayer) this.outbox.push({ t: 'kick', side: r.kickSide });
        }
        if (r.kickReady && this.net !== 'client') this.resolveKickHit(r, all);
        if (r.landed && r.landed.airT > 0.3) this.emit('land', { rider: r, ...r.landed });
        if (r.state === 'ride') this.collectPickups(r);
        // Guard rails
        const side = r.x > 0 ? 1 : -1;
        const railX = track.halfWidth + RAIL_X;
        if (Math.abs(r.x) > railX && railAt(this.roadside, r.s, side)) {
          if (Math.abs(r.vx) > 2.5 || (r.speed > 30 && Math.abs(r.vx) > 1.2)) {
            r.x = side * (railX - 0.1);
            crash(r, 'rail', -side);
            r.speed *= 0.5;
            this.emit('crash', { rider: r, cause: 'rail' });
          } else {
            r.x = side * railX;
            r.vx = -side * 0.5;
            r.speed *= 0.985;
            if (r.isPlayer) this.emit('scrape', { rider: r });
          }
        }
        // Obstacles next to the road
        if (Math.abs(r.x) > track.halfWidth + OBSTACLE_X && r.speed > 12) {
          crash(r, 'obstacle');
          this.emit('crash', { rider: r, cause: 'obstacle' });
        }
      }
    }

    for (const pk of this.pickups) if (pk.takenT > 0) pk.takenT = Math.max(0, pk.takenT - dt);
    this.collideRiders(all);
    if (this.traffic) {
      if (this.net === 'client') this.stepNetCars(dt);
      else this.traffic.update(dt, this.focusS());
      this.collideTraffic(all);
    }
    if (this.net === 'client') this.updateSiren();
    else this.updatePolice(dt);

    // Finish line
    for (const r of this.riders) {
      if (this.net === 'client' && r.puppet) continue;   // the host says who finished
      if (!r.finished && r.s >= this.finishS) {
        r.finished = true;
        r.finishTime = this.time;
        r.place = this.riders.filter((o) => o.finished).length;
        if (r.state === 'ride') r.state = 'finished';
        this.emit('finish', { rider: r, place: r.place });
        if (r.isPlayer) this.endRace({ place: r.place });
      }
    }

    // Busted / wrecked
    const p = this.player;
    if (!this.result) this.updateArrest(dt);
    if (!this.result && p.bikeDamage >= 100 && p.state !== 'crash') {
      this.endRace({ wrecked: true, place: this.riders.length });
      this.emit('wrecked', { rider: p });
    }
  }

  // Police close by while you lie on the road or crawl along: the meter fills. Ride off (or knock
  // them down) before it is full and it drains again.
  updateArrest(dt) {
    const p = this.player;
    const down = p.state === 'crash' || (p.state === 'ride' && p.speed < ARREST_SPEED);
    const cop = down && this.police.some((c) => c.state === 'ride' && Math.abs(c.s - p.s) < (c.speed < 22 ? ARREST_STOPPED : ARREST_RANGE));
    const was = this.arrest;
    if (cop) this.arrest += dt / (CRASH_TIME + ARREST_GRACE[Math.min(4, this.level - 1)]);
    else if (p.state !== 'crash') this.arrest = Math.max(0, this.arrest - dt / 2.5);
    if (cop && was === 0) this.emit('arrest', { rider: p });
    if (was > 0 && this.arrest === 0) this.emit('escaped', { rider: p });
    if (this.arrest >= 1) {
      this.arrest = 1;
      this.endRace({ busted: true, fine: 400 * this.level + Math.round(this.rng() * 200), place: this.riders.length });
      this.emit('busted', { rider: p });
    }
  }

  // Riding right behind somebody: builds up in under a second and lasts a moment after pulling out.
  updateDraft(r, all, dt) {
    const behind = (o) => { const ds = o.s - r.s; return ds > DRAFT.min && ds < DRAFT.max && Math.abs(o.x - r.x) < DRAFT.lat && o.speed > 15; };
    const on = r.state === 'ride' && r.speed > 22 && !r.offroad
      && (all.some((o) => o !== r && o.state !== 'crash' && behind(o)) || (this.traffic ? this.traffic.cars.some((c) => c.dir > 0 && !c.parked && behind(c)) : false));
    r.draft = on ? Math.min(1, r.draft + dt / DRAFT.build) : Math.max(0, r.draft - dt / DRAFT.fade);
  }

  // A rammer bangs into somebody: a hard shove, a little damage, never a knockout.
  tryRam(a, b, dx) {
    if (a.style !== 'rammer' || !a.ai || a.ai.ramWait > 0 || a.vx * Math.sign(dx) < 0.8 || b.safeT > 0) return;
    const side = Math.sign(dx) || 1;
    a.ai.ramWait = RAM.wait;
    b.health = Math.max(1, b.health - RAM.damage);
    b.lastHitT = 0; b.hitFlash = 0.25;
    b.vx += side * RAM.push;
    b.wobble = Math.min(1, b.wobble + 0.8);
    a.vx = -side * 1.5;
    this.emit('ram', { attacker: a, target: b });
    if (this.net === 'host' && b.puppet) {
      b.netLockT = 0.6;
      this.outbox.push({ t: 'hit', a: a.id, b: b.id, dmg: RAM.damage, side, ko: false, taken: null, kick: true, fall: false, ram: true });
    }
  }

  resolveKickHit(r, all) {
    const hit = resolveKick(r, r.kickSide, all, this.rng, { dodge: this.dodge });
    if (!hit) return;
    if (hit.miss) { this.emit('miss', { attacker: r, target: hit.target }); return; }
    r.kickSide = hit.side;
    this.emit('hit', { attacker: r, ...hit });
    if (hit.crashed) this.emit('crash', { rider: hit.target, cause: 'kick' });
    if (this.net === 'host') {
      if (hit.target.puppet) hit.target.netLockT = 0.6;
      this.outbox.push({ t: 'hit', a: r.id, b: hit.target.id, dmg: hit.damage, side: r.kickSide, ko: hit.knockedOut, taken: null, kick: true, fall: hit.crashed && !hit.knockedOut });
    }
  }

  collectPickups(r) {
    for (const pk of this.pickups) {
      if (pk.takenT > 0 || Math.abs(pk.s - r.s) > 1.8 || Math.abs(pk.x - r.x) > 1.1) continue;
      if (pk.kind === 'nitro') { if (r.nitro > 0.95) continue; r.nitro = Math.min(1, r.nitro + NITRO_GAIN.pickup); }
      else { if (r.weapon === pk.kind) continue; r.weapon = pk.kind; }   // a different weapon swaps the one in hand
      pk.takenT = PICKUP_RESPAWN;
      this.emit('pickup', { rider: r, kind: pk.kind });
      if (this.net === 'client' && r.isPlayer) this.outbox.push({ t: 'pick', i: pk.i });
    }
  }

  // Host: a client took a pickup.
  netPick(i) { const pk = this.pickups[i]; if (pk) pk.takenT = PICKUP_RESPAWN; }

  // A kick thrown by a remote person (host side).
  netKick(r, side) {
    if (r.state !== 'ride' || r.kickT > 0 || r.punchT > 0) return;
    r.kickT = KICK_TIME; r.kickWind = KICK_WINDUP; r.kickSide = side; r.kickStarted = true;
  }

  // computer riders swinging at a person miss this often (35 % on level 1 … 15 % on level 5)
  get dodge() { return Math.max(0.12, 0.35 - 0.05 * (this.level - 1)); }

  resolveHit(r, all) {
    const hit = resolvePunch(r, r.punchSide, all, this.rng, { dodge: this.dodge });
    if (!hit) return;
    if (hit.miss) { this.emit('miss', { attacker: r, target: hit.target }); return; }
    r.punchSide = hit.side;   // aim assist may have turned the swing
    this.emit('hit', { attacker: r, ...hit });
    if (this.net === 'host') {
      if (hit.target.puppet) hit.target.netLockT = 0.6;
      if (r.puppet && hit.weaponTaken) r.netLockT = 0.6;
      this.outbox.push({ t: 'hit', a: r.id, b: hit.target.id, dmg: hit.damage, side: r.punchSide, ko: hit.knockedOut, taken: hit.weaponTaken || null, st: hit.stolen ? 1 : hit.recovered ? 2 : 0 });
    }
  }

  stepNetCars(dt) {
    for (const c of this.traffic.cars) {
      c.s += c.dir * c.speed * dt;
      if (c.netS !== undefined) {
        c.netAge += dt;
        const ts = c.netS + c.dir * c.speed * Math.min(c.netAge, 0.5);
        c.s += (ts - c.s) * Math.min(1, 5 * dt);
      }
      c.honkT = Math.max(0, (c.honkT || 0) - dt);
      if (c.brakeT > 0) c.brakeT -= dt;
    }
  }

  updateSiren() {
    const p = this.player;
    const near = this.police.some((c) => Math.abs(c.s - p.s) < 140 && c.state !== 'crash');
    if (near !== this.sirenOn) { this.sirenOn = near; this.emit('siren', { on: near }); }
  }

  collideRiders(all) {
    for (let i = 0; i < all.length; i++) {
      const a = all[i];
      if (a.state === 'crash') continue;
      for (let j = i + 1; j < all.length; j++) {
        const b = all[j];
        if (b.state === 'crash') continue;
        const ds = b.s - a.s, dx = b.x - a.x;
        if (a.safeT > 0 || b.safeT > 0) continue;
        if (Math.abs(ds) < 1.9 && Math.abs(dx) < 0.85) {
          if (this.net !== 'client') { this.tryRam(a, b, dx); this.tryRam(b, a, -dx); }
          const push = (0.85 - Math.abs(dx)) * 0.5 * (dx >= 0 ? 1 : -1);
          if (!a.puppet) { a.x -= push; a.vx -= push * 4; }
          if (!b.puppet) { b.x += push; b.vx += push * 4; }
          // the one behind loses a bit of speed
          if (ds > 0) a.speed *= 0.985; else b.speed *= 0.985;
          if (a.isPlayer || b.isPlayer) this.emit('bump', { a, b });
        }
      }
    }
  }

  collideTraffic(all) {
    for (const c of this.traffic.cars) {
      for (const r of all) {
        if (r.state === 'crash' || r.puppet) continue;
        const ds = Math.abs(r.s - c.s), dx = Math.abs(r.x - c.x);
        if (r.isPlayer) this.checkNearMiss(r, c, dx);
        if (ds < c.len / 2 + 0.9 && dx < c.width / 2 + 0.35) {
          // just back on the bike: pass through, and stay protected until clear of the car
          if (r.safeT > 0) { r.safeT = Math.max(r.safeT, 0.15); continue; }
          crash(r, 'car', r.x >= c.x ? 1 : -1);
          if (c.dir > 0) r.speed = Math.min(r.speed, c.speed); else r.speed *= 0.2;
          c.brakeT = 1.5;
          this.emit('crash', { rider: r, cause: 'car', car: c });
        } else if (r.isPlayer && c.honkT <= 0 && ds < 35 && dx < c.width / 2 + 1.2 && ((c.s - r.s) > 0)) {
          c.honkT = 4;
          this.emit('horn', { car: c });
        }
      }
    }
  }

  // Counted once the car is completely behind: how close did it get?
  checkNearMiss(r, c, dx) {
    const ahead = c.s - r.s, reach = c.len / 2 + 1;
    if (ahead > reach) { c.nearGap = Infinity; return; }
    if (c.nearGap === undefined) return;             // came from behind or appeared beside us
    if (ahead > -reach) { c.nearGap = Math.min(c.nearGap, dx - c.width / 2 - 0.35); return; }
    const gap = c.nearGap;
    c.nearGap = undefined;
    const closing = r.speed - c.dir * c.speed;
    if (c.parked || r.state !== 'ride' || r.safeT > 0 || gap > NEAR.gap || closing < NEAR.minClosing) return;
    const oncoming = c.dir < 0;
    r.nitro = Math.min(1, r.nitro + (oncoming ? NEAR.oncoming : NEAR.same));
    this.emit('nearMiss', { rider: r, car: c, oncoming });
  }

  updatePolice(dt) {
    const p = this.player;
    if (!this.policeEnabled) return;
    if (!this.result) {
      this.copTimer -= dt;
      const maxCops = Math.min(3, this.level - 1);
      if (this.copTimer <= 0 && this.police.length < maxCops && p.state === 'ride' && p.s > 300 && p.s < this.finishS - 400) {
        this.copTimer = 30 + this.rng() * 30;
        this.spawnCop(p.s - 90);
      }
    }
    // From level 3 the police also block the road ahead: parked cars across it with one gap.
    if (this.level >= 3 && this.traffic && !this.result) {
      this.blockTimer -= dt;
      if (this.blockTimer <= 0 && p.state === 'ride' && p.s > 500 && p.s < this.finishS - 900) {
        this.blockTimer = 55 + this.rng() * 40;
        this.spawnRoadblock(p.s + 620);
      }
    }
    this.roadblocks = this.roadblocks.filter((b) => b.s > p.s - 200);
    // Cops that fall far behind give up (after a crash for example) and come back later.
    this.police = this.police.filter((c) => c.s > p.s - 260 && c.s < this.finishS);
    const near = this.police.some((c) => Math.abs(c.s - p.s) < 140 && c.state !== 'crash');
    if (near !== this.sirenOn) { this.sirenOn = near; this.emit('siren', { on: near }); }
  }

  spawnRoadblock(s) {
    const hw = this.track.halfWidth;
    const gapW = 3.4;
    const gap = (this.rng() * 2 - 1) * (hw - 2.6);
    const CAR_L = 4.4, CAR_W = 1.85;
    // clear normal traffic around the block
    this.traffic.cars = this.traffic.cars.filter((c) => c.parked || Math.abs(c.s - s) > 90);
    // cars side by side, starting right at the gap and going outwards past the road edge
    const place = (edge, dir) => {
      for (let x = edge + dir * CAR_L / 2; Math.abs(x - dir * CAR_L / 2) < hw + 1.5; x += dir * (CAR_L + 0.15)) {
        const k = this.traffic.cars.length;
        this.traffic.cars.push({
          id: this.traffic.nextId++, s: s + (k % 2) * 0.6, x, lane: x, dir: 1, kind: 'police', color: 0xf2f4f7,
          len: CAR_W, width: CAR_L, speed: 0, baseSpeed: 0, honkT: 9, brakeT: 0, parked: true, yaw: (k % 2 ? 1 : -1) * Math.PI / 2,
        });
      }
    };
    place(gap - gapW / 2, -1);
    place(gap + gapW / 2, 1);
    this.roadblocks.push({ s, gap });
    this.emit('roadblock', { s, gap });
  }

  playerTopSpeed() { return topSpeedOf(this.player); }
}
