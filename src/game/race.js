// One race: riders, traffic, police, collisions, finish and result.
import { buildTrack } from '../track/track.js';
import { makeSegments, RIVALS, BIKES } from '../core/data.js';
import { mulberry32 } from '../core/rng.js';
import { createRider, stepRider, topSpeedOf, PUNCH_TIME, PUNCH_WINDUP } from './rider.js';
import { resolvePunch, crash, updateCrash, RIVAL_WEAPONS } from './combat.js';

// Light weapons early, heavy ones (pipe, crowbar) become common later.
function pickWeapon(rng, level) {
  const weights = { club: 3, chain: 3, bat: 2 + level * 0.3, pipe: 0.6 + level * 0.5, crowbar: 0.6 + level * 0.5 };
  let t = rng() * RIVAL_WEAPONS.reduce((a, k) => a + weights[k], 0);
  for (const k of RIVAL_WEAPONS) { t -= weights[k]; if (t <= 0) return k; }
  return 'club';
}
import { aiInput, makeBrain } from './ai.js';
import { Traffic } from './traffic.js';
import { planRoadside, railAt } from '../track/roadside.js';

const GRID_X = [-5.2, -1.8, 1.8, 5.2];
const OBSTACLE_X = 7; // metres beyond the asphalt where trees/rails start
const BUST_RANGE = 30;
export const RUNOUT = 320;
const RAIL_X = 1.3; // guard rail distance beyond the asphalt edge

export class Race {
  constructor(trackDef, { level = 1, bike = BIKES[0], bikeDamage = 0, seed = Date.now() % 100000, segments, traffic = true, police = true, playerName = 'Du' } = {}) {
    this.trackDef = trackDef;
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
    const pool = [...RIVALS].sort(() => rng() - 0.5).slice(0, 7);
    this.riders = [];
    let k = 0;
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 4; col++) {
        const s = 30 - row * 9 - (col % 2) * 2;
        const x = GRID_X[col];
        if (row === 1 && col === 2) {
          this.player = createRider({ id: 0, name: playerName, bike, s, x, isPlayer: true, color: 0xf5f5f5 });
          this.player.bikeDamage = bikeDamage;
          this.riders.push(this.player);
          continue;
        }
        const p = pool[k++];
        const bikeIdx = Math.max(0, Math.min(BIKES.length - 1, level - 2 + Math.floor(rng() * 3)));
        const r = createRider({ id: k, name: p.name, bike: BIKES[bikeIdx], s, x, color: p.color });
        r.ai = makeBrain({ ...p, skill: Math.min(1, p.skill * (0.85 + level * 0.05)) }, rng);
        if (rng() < Math.min(0.95, 0.35 + p.weapon * (0.6 + level * 0.08))) r.weapon = pickWeapon(rng, level);
        this.riders.push(r);
      }
    }
    this.traffic = traffic ? new Traffic(rng, { density: 5 + level * 1.6, trackLength: this.finishS }) : null;
    if (this.traffic) this.traffic.update(0, this.player.s);
    // online: null (offline) | 'host' (authoritative) | 'client' (simulates only its own rider)
    this.net = null;
    this.outbox = [];
    this.hold = false;
  }

  // ---------- online races ----------
  byId(id) { return this.riders.find((r) => r.id === id) || this.police.find((r) => r.id === id) || null; }

  // A grid slot driven by a person instead of the AI.
  makeHuman(id, { name, bike, color }) {
    const r = this.byId(id);
    r.ai = null; r.weapon = null; r.human = true;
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
    r.net = { s: st.s, x: st.x, speed: st.speed, age: 0 };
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
    if (st.weapon !== undefined) r.weapon = st.weapon;
    if (st.bikeDamage !== undefined) r.bikeDamage = st.bikeDamage;
    if (st.knockouts !== undefined) r.knockouts = st.knockouts;
    if (st.finished !== undefined && st.finished && !r.finished) { r.finished = true; r.finishTime = st.finishTime; r.place = st.place || r.place; }
    if (st.hitFlash) r.hitFlash = Math.max(r.hitFlash, st.hitFlash);
    // punches: the animation starts when the network says so (the host resolves the hit itself)
    if (st.punchT > 0 && r.punchT <= 0 && st.punchSide) {
      r.punchT = st.punchT; r.punchSide = st.punchSide; r.punchStarted = true; r.punchWind = 0;
    }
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
      punchT: R(r.punchT), punchSide: r.punchSide, weapon: r.weapon, health: Math.round(r.health),
      finished: r.finished, finishTime: R(r.finishTime), place: r.place, hitFlash: R(r.hitFlash), knockouts: r.knockouts,
    });
    return {
      t: 'snap', time: R(this.time), countdown: R(this.countdown),
      riders: this.riders.map(rider),
      cops: this.police.map(rider),
      cars: this.traffic ? this.traffic.cars.map((c) => ({ id: c.id, kind: c.kind, color: c.color, s: R(c.s), x: R(c.x), dir: c.dir, speed: R(c.speed), len: c.len, width: c.width })) : [],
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
        c.isCop = true; c.weapon = 'baton'; c.puppet = true;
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
        c.netS = n.s; c.netAge = 0; c.speed = n.speed; c.x = n.x;
        return c;
      });
    }
  }

  // Client: what the host needs to know about our rider.
  localState() {
    const p = this.player, R = (v) => Math.round(v * 100) / 100;
    return {
      t: 'st', s: R(p.s), x: R(p.x), speed: R(p.speed), vx: R(p.vx), lean: R(p.lean), yaw: R(p.yaw),
      state: p.state, crashT: R(p.crashT), crashSide: p.crashSide || 0, crashSpeed: R(p.crashSpeed || 0),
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
      b.vx += m.side * 2.6;
      b.wobble = Math.min(1, b.wobble + 0.6);
      if (m.ko) crash(b, 'knockout', m.side);
      if (m.taken) b.weapon = null;
    } else b.hitFlash = 0.3;
    if (a === this.player) {
      if (m.ko) a.knockouts++;
      if (m.taken) a.weapon = m.taken;
    }
    this.emit('hit', { attacker: a, target: b, damage: m.dmg, knockedOut: m.ko, weaponTaken: m.taken || null, weapon: m.taken || a.weapon });
  }

  emit(type, data = {}) { this.events.push({ type, ...data }); }
  drainEvents() { const e = this.events; this.events = []; return e; }

  spawnCop(s) {
    const bike = BIKES[Math.min(BIKES.length - 1, this.level)];
    const cop = createRider({ id: 100 + this.copSeq++, name: 'Polizei', bike, s, x: -1.8, color: 0x1d3c8f });
    cop.ai = makeBrain({ skill: 0.9, aggression: 1, cop: true }, this.rng);
    cop.isCop = true;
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
        continue;
      }
      if (r.state === 'crash') {
        if (updateCrash(r, track, dt) && r.isPlayer) this.emit('remount', { rider: r });
      } else {
        let input;
        if (r.isPlayer) input = this.result ? this.playerAutopilot() : playerInput;
        else input = aiInput(r, this, dt);
        stepRider(r, input, track, dt);
        if (r.punchStarted) {
          this.emit('swing', { rider: r, side: r.punchSide });
          if (this.net === 'client' && r.isPlayer) this.outbox.push({ t: 'punch', side: r.punchSide });
        }
        if (r.punchReady && this.net !== 'client') this.resolveHit(r, all);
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
    if (!this.result && p.state === 'crash') {
      const cop = this.police.find((c) => c.state !== 'crash' && Math.abs(c.s - p.s) < BUST_RANGE);
      if (cop) {
        this.endRace({ busted: true, fine: 400 * this.level + Math.round(this.rng() * 200), place: this.riders.length });
        this.emit('busted', { rider: p });
      }
    }
    if (!this.result && p.bikeDamage >= 100 && p.state !== 'crash') {
      this.endRace({ wrecked: true, place: this.riders.length });
      this.emit('wrecked', { rider: p });
    }
  }

  resolveHit(r, all) {
    const hit = resolvePunch(r, r.punchSide, all, this.rng);
    if (!hit) return;
    this.emit('hit', { attacker: r, ...hit });
    if (this.net === 'host') {
      if (hit.target.puppet) hit.target.netLockT = 0.6;
      if (r.puppet && hit.weaponTaken) r.netLockT = 0.6;
      this.outbox.push({ t: 'hit', a: r.id, b: hit.target.id, dmg: hit.damage, side: r.punchSide, ko: hit.knockedOut, taken: hit.weaponTaken || null });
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
        if (Math.abs(ds) < 1.9 && Math.abs(dx) < 0.85) {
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
        if (ds < c.len / 2 + 0.9 && dx < c.width / 2 + 0.35) {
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
    // Cops that fall far behind give up (after a crash for example) and come back later.
    this.police = this.police.filter((c) => c.s > p.s - 260 && c.s < this.finishS);
    const near = this.police.some((c) => Math.abs(c.s - p.s) < 140 && c.state !== 'crash');
    if (near !== this.sirenOn) { this.sirenOn = near; this.emit('siren', { on: near }); }
  }

  playerTopSpeed() { return topSpeedOf(this.player); }
}
