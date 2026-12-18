// One race: riders, traffic, police, collisions, finish and result.
import { buildTrack } from '../track/track.js';
import { makeSegments, RIVALS, BIKES } from '../core/data.js';
import { mulberry32 } from '../core/rng.js';
import { createRider, stepRider, topSpeedOf } from './rider.js';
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
      if (r.state === 'crash') {
        if (updateCrash(r, track, dt) && r.isPlayer) this.emit('remount', { rider: r });
      } else {
        let input;
        if (r.isPlayer) input = this.result ? this.playerAutopilot() : playerInput;
        else input = aiInput(r, this, dt);
        stepRider(r, input, track, dt);
        if (r.punchStarted) this.emit('swing', { rider: r, side: r.punchSide });
        if (r.punchReady) {
          const hit = resolvePunch(r, r.punchSide, all, this.rng);
          if (hit) this.emit('hit', { attacker: r, ...hit });
        }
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
      this.traffic.update(dt, this.player.s);
      this.collideTraffic(all);
    }
    this.updatePolice(dt);

    // Finish line
    for (const r of this.riders) {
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
          a.x -= push; b.x += push;
          a.vx -= push * 4; b.vx += push * 4;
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
        if (r.state === 'crash') continue;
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
