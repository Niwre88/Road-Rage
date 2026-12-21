// Cars on the road around the player. dir +1 drives with us (right lanes), -1 comes towards us (left lanes).
import { randRange, pick } from '../core/rng.js';

export const LANES = { oncoming: [-5.6, -1.9], same: [1.9, 5.6] };
const KINDS = [
  { kind: 'car', len: 4.4, width: 1.85, w: 6 },
  { kind: 'hatch', len: 3.9, width: 1.75, w: 4 },
  { kind: 'van', len: 5.2, width: 2.0, w: 2 },
  { kind: 'pickup', len: 5.4, width: 2.0, w: 2 },
  { kind: 'truck', len: 9.5, width: 2.5, w: 1 },
];
const CAR_COLORS = [0xc0392b, 0x2e86de, 0xf1c40f, 0xecf0f1, 0x2d3436, 0x27ae60, 0x8e44ad, 0xe67e22, 0x95a5a6, 0x6d214f, 0x1e3799];
const BEHIND = 160, AHEAD = 900;

function pickKind(rng) {
  const total = KINDS.reduce((a, k) => a + k.w, 0);
  let v = rng() * total;
  for (const k of KINDS) { if ((v -= k.w) <= 0) return k; }
  return KINDS[0];
}

export class Traffic {
  constructor(rng, { density = 8, trackLength = 5000 } = {}) {
    this.rng = rng;
    this.density = density; // cars per km
    this.trackLength = trackLength;
    this.cars = [];
    this.nextId = 1;
  }

  spawn(s, dir) {
    const rng = this.rng;
    const k = pickKind(rng);
    const lanes = dir > 0 ? LANES.same : LANES.oncoming;
    const lane = pick(rng, lanes);
    const base = k.kind === 'truck' ? 17 : 21;
    const car = {
      id: this.nextId++, s, x: lane, lane, dir, kind: k.kind, len: k.len, width: k.width,
      speed: randRange(rng, base, base + 7), baseSpeed: 0,
      color: pick(rng, CAR_COLORS), honkT: 0, brakeT: 0,
    };
    car.baseSpeed = car.speed;
    this.cars.push(car);
    return car;
  }

  // focus: the player's s, or a list of them (online races keep traffic around every person)
  fill(focus) {
    const list = Array.isArray(focus) ? focus : [focus];
    for (const f of list) this.fillAround(f, list);
  }

  fillAround(focusS, list) {
    const want = Math.round(this.density * (BEHIND + AHEAD) / 1000);
    const near = () => this.cars.filter((c) => c.s > focusS - BEHIND && c.s < focusS + AHEAD + 100).length;
    let guard = 0;
    while (near() < want && guard++ < 100) {
      const dir = this.rng() < 0.5 ? 1 : -1;
      const s = randRange(this.rng, focusS + 120, focusS + AHEAD);
      // don't pop cars into view of someone else
      if (list.length > 1 && list.some((o) => o !== focusS && Math.abs(s - o) < 120)) continue;
      if (s > this.trackLength - 30 || s < 30) continue;
      if (this.cars.some((c) => Math.abs(c.s - s) < 22)) continue;
      this.spawn(s, dir);
    }
  }

  update(dt, focus) {
    const list = Array.isArray(focus) ? focus : [focus];
    for (const c of this.cars) {
      // keep distance to the car in front in the same lane
      let target = c.baseSpeed;
      if (c.parked) continue;
      for (const o of this.cars) {
        if (o === c) continue;
        if (o.parked ? Math.abs(o.x - c.x) > o.width / 2 + c.width / 2 : o.lane !== c.lane) continue;
        const gap = (o.s - c.s) * c.dir - (o.parked ? o.len / 2 + c.len / 2 : 0);
        if (gap > 0 && gap < 30) target = Math.min(target, o.parked ? (gap < 8 ? 0 : 6) : o.speed * (gap < 14 ? 0.85 : 1));
      }
      if (c.brakeT > 0) { c.brakeT -= dt; target = Math.min(target, 6); }
      c.braking = target < c.speed - 0.3;
      c.speed += Math.max(-8 * dt, Math.min(3 * dt, target - c.speed));
      c.s += c.dir * c.speed * dt;
      c.honkT = Math.max(0, c.honkT - dt);
    }
    // recycle cars that fell out of the window
    this.cars = this.cars.filter((c) => c.s > 0 && c.s < this.trackLength && list.some((f) => c.s > f - BEHIND && c.s < f + AHEAD + 100));
    this.fill(list);
  }
}
