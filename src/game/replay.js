// Records a race (riders, police, traffic) at a fixed rate and plays highlights back by writing the recorded
// state into the race objects, so the normal renderer draws the replay. KOs and crashes get slow motion.
import { WEAPONS } from './combat.js';

const RATE = 20;                 // recorded frames per second
const WEAPON_IDS = Object.keys(WEAPONS);
const STATES = ['ride', 'crash', 'finished'];
// numeric rider fields, in this order (state, weapon and flags are encoded separately)
const RF = ['s', 'x', 'yaw', 'lean', 'speed', 'vx', 'punchT', 'punchSide', 'kickT', 'kickSide', 'hitFlash', 'wobble', 'crashT', 'crashSpeed', 'crashSide', 'brake', 'health', 'air', 'safeT', 'slide'];
const LERP = new Set(['s', 'x', 'yaw', 'lean', 'speed', 'vx', 'punchT', 'kickT', 'hitFlash', 'wobble', 'crashT', 'brake', 'health', 'air', 'safeT', 'slide']);
const CF = ['s', 'x', 'speed', 'yaw'];

export class Recorder {
  constructor(race) {
    this.race = race;
    this.frames = [];
    this.events = [];
    this.next = 0;
    this.carInfo = new Map();     // id -> { kind, color, dir, len, width, parked }
    this.copIds = new Set();
  }

  capture() {
    const race = this.race;
    if (race.countdown > 0) return;
    // events are peeked (main.js drains them afterwards)
    for (const e of race.events) {
      if (e.type === 'hit' && (e.knockedOut || e.target.isPlayer || e.attacker.isPlayer)) {
        this.events.push({ t: race.time, type: e.knockedOut ? 'ko' : 'hit', a: e.attacker.id, b: e.target.id, kick: !!e.kick, weapon: e.weapon || null, player: e.target.isPlayer || e.attacker.isPlayer });
      } else if (e.type === 'crash') {
        this.events.push({ t: race.time, type: 'crash', b: e.rider.id, cause: e.cause, player: !!e.rider.isPlayer });
      } else if (e.type === 'finish' && e.rider.isPlayer) {
        this.events.push({ t: race.time, type: 'finish', b: e.rider.id, player: true, place: e.place });
      }
    }
    if (race.time < this.next) return;
    this.next = race.time + 1 / RATE;
    const riders = race.riders.map((r) => this.packRider(r));
    const cops = race.police.map((r) => { this.copIds.add(r.id); return { id: r.id, d: this.packRider(r) }; });
    const cars = [];
    if (race.traffic) for (const c of race.traffic.cars) {
      if (!this.carInfo.has(c.id)) this.carInfo.set(c.id, { kind: c.kind, color: c.color, dir: c.dir, len: c.len, width: c.width, parked: !!c.parked });
      cars.push(c.id, c.s, c.x, c.speed, c.yaw ?? (c.dir < 0 ? Math.PI : 0), c.braking || c.brakeT > 0 ? 1 : 0);
    }
    this.frames.push({ t: race.time, riders, cops, cars: Float32Array.from(cars) });
  }

  packRider(r) {
    const a = new Float32Array(RF.length + 4);
    for (let i = 0; i < RF.length; i++) a[i] = r[RF[i]] || 0;
    a[RF.length] = Math.max(0, STATES.indexOf(r.state));
    a[RF.length + 1] = r.weapon ? WEAPON_IDS.indexOf(r.weapon) + 1 : 0;
    a[RF.length + 2] = (r.boost ? 1 : 0) | (r.offroad ? 2 : 0) | (r.finished ? 4 : 0);
    a[RF.length + 3] = r.nitro || 0;
    return a;
  }

  get duration() { return this.frames.length ? this.frames[this.frames.length - 1].t - this.frames[0].t : 0; }

  // Highlight clips: KOs/crashes (player-related first), then the player's finish.
  clips(max = 6) {
    const ev = this.events.filter((e) => e.type === 'ko' || e.type === 'crash' || (e.type === 'hit' && e.player));
    const score = (e) => (e.type === 'ko' ? 3 : e.type === 'crash' ? 2 : 1) + (e.player ? 3 : 0);
    const picked = [...ev].sort((a, b) => score(b) - score(a)).slice(0, max).sort((a, b) => a.t - b.t);
    const t0 = this.frames.length ? this.frames[0].t : 0;
    const tEnd = this.frames.length ? this.frames[this.frames.length - 1].t : 0;
    const clips = [];
    for (const e of picked) {
      const c = { t0: Math.max(t0, e.t - 2.4), t1: Math.min(tEnd, e.t + 2.2), slow: [e.t - 0.35, e.t + 1.3], focus: e.b, event: e };
      const prev = clips[clips.length - 1];
      if (prev && c.t0 < prev.t1) { prev.t1 = Math.max(prev.t1, c.t1); continue; }
      clips.push(c);
    }
    const fin = this.events.find((e) => e.type === 'finish');
    if (fin) clips.push({ t0: Math.max(t0, fin.t - 5), t1: Math.min(tEnd, fin.t + 1.8), slow: [fin.t - 0.6, fin.t + 0.6], focus: fin.b, event: fin });
    if (!clips.length && tEnd - t0 > 1) clips.push({ t0: Math.max(t0, tEnd - 12), t1: tEnd, slow: null, focus: this.race.player.id, event: null });
    return clips;
  }

  // Index of the last frame at or before time t (binary search).
  frameAt(t) {
    const f = this.frames;
    let lo = 0, hi = f.length - 1;
    if (hi < 0) return -1;
    if (t <= f[0].t) return 0;
    if (t >= f[hi].t) return hi;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (f[mid].t <= t) lo = mid; else hi = mid;
    }
    return lo;
  }

  // Writes the state at time t into the race objects (riders in place, police/cars as proxies).
  apply(t, proxies) {
    const race = this.race;
    const i = this.frameAt(t);
    if (i < 0) return;
    const A = this.frames[i], B = this.frames[Math.min(this.frames.length - 1, i + 1)];
    const k = B.t > A.t ? Math.max(0, Math.min(1, (t - A.t) / (B.t - A.t))) : 0;
    race.riders.forEach((r, j) => this.unpack(r, A.riders[j], B.riders[j], k));
    // police: proxies by id (kept so the renderer keeps their models)
    const cops = [];
    for (const c of A.cops) {
      let o = proxies.cops.get(c.id);
      if (!o) { o = { id: c.id, isCop: true, name: 'Polizei', color: 0x1d3c8f, bike: race.riders[0].bike }; proxies.cops.set(c.id, o); }
      const nb = B.cops.find((x) => x.id === c.id);
      this.unpack(o, c.d, nb ? nb.d : c.d, k);
      cops.push(o);
    }
    race.police = cops;
    if (race.traffic) {
      const cars = [];
      const nb = new Map();
      for (let q = 0; q < B.cars.length; q += 6) nb.set(B.cars[q], q);
      for (let q = 0; q < A.cars.length; q += 6) {
        const id = A.cars[q];
        let o = proxies.cars.get(id);
        if (!o) { o = { id, ...this.carInfo.get(id) }; proxies.cars.set(id, o); }
        const qb = nb.get(id);
        const lerp = (n) => (qb == null ? A.cars[q + n] : A.cars[q + n] + (B.cars[qb + n] - A.cars[q + n]) * k);
        o.s = lerp(1); o.x = lerp(2); o.speed = lerp(3); o.yaw = A.cars[q + 4]; o.braking = A.cars[q + 5] > 0; o.brakeT = 0;
        cars.push(o);
      }
      race.traffic.cars = cars;
    }
  }

  unpack(r, a, b, k) {
    for (let i = 0; i < RF.length; i++) {
      const f = RF[i];
      r[f] = LERP.has(f) ? a[i] + (b[i] - a[i]) * k : a[i];
    }
    const n = RF.length;
    r.state = STATES[a[n]] || 'ride';
    r.weapon = a[n + 1] ? WEAPON_IDS[a[n + 1] - 1] : null;
    r.boost = !!(a[n + 2] & 1);
    r.offroad = !!(a[n + 2] & 2);
    r.nitro = a[n + 3];
  }
}

// Plays the clips one after another. step(dt) returns false when done.
export class Replay {
  constructor(recorder) {
    this.rec = recorder;
    this.race = recorder.race;
    this.clips = recorder.clips();
    this.i = 0;
    this.t = this.clips.length ? this.clips[0].t0 : 0;
    this.proxies = { cops: new Map(), cars: new Map() };
    this.rate = 1;
    this.clipT = 0;
    this.fired = new Set();
    // keep the real end-of-race state to restore afterwards
    this.saved = { police: this.race.police, cars: this.race.traffic ? this.race.traffic.cars : null, riders: this.race.riders.map((r) => ({ ...r })) };
    this.done = !this.clips.length;
    if (!this.done) this.rec.apply(this.t, this.proxies);
  }
  get clip() { return this.clips[this.i] || null; }
  get focus() {
    const c = this.clip;
    if (!c) return this.race.player;
    return this.race.byId(c.focus) || this.race.player;
  }
  // events in the window just played (for puffs and sounds)
  step(dt) {
    if (this.done) return false;
    const c = this.clip;
    const slow = c.slow && this.t >= c.slow[0] && this.t <= c.slow[1];
    this.rate += ((slow ? 0.28 : 1) - this.rate) * Math.min(1, dt * 6);
    const prevT = this.t;
    this.t += dt * this.rate;
    this.clipT += dt;
    this.happened = this.rec.events.filter((e) => e.t > prevT && e.t <= this.t);
    if (this.t >= c.t1) return this.nextClip();
    this.rec.apply(this.t, this.proxies);
    return true;
  }
  nextClip() {
    this.i++;
    this.clipT = 0;
    if (this.i >= this.clips.length) { this.done = true; return false; }
    this.t = this.clips[this.i].t0;
    this.rate = 1;
    this.rec.apply(this.t, this.proxies);
    return true;
  }
  restore() {
    const race = this.race;
    race.police = this.saved.police;
    if (race.traffic) race.traffic.cars = this.saved.cars;
    race.riders.forEach((r, j) => Object.assign(r, this.saved.riders[j]));
  }
}
