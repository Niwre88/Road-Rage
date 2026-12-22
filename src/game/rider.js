import { cooldownOf, KICK } from './combat.js';
// Motorcycle + rider simulation in track coordinates.
export const PUNCH_WINDUP = 0.12;   // s until a punch lands
export const PUNCH_TIME = 0.38;     // s of the whole punch animation
export const OFFROAD_MARGIN = 1.0;  // m beyond the asphalt edge before it counts as off-road
export const KICK_WINDUP = 0.16, KICK_TIME = 0.46;
export const NITRO_USE = 0.42;      // tank per second
export const NITRO_REGEN = 1 / 40;  // a full tank by itself in 40 s (hits, K.O.s and cans add more)
export const NITRO_TOP = 1.22, NITRO_ACCEL = 1.0;
const CENTRIFUGAL = 0.5;
// Bends: sideways acceleration the tyres can take (m/s², arcade scale). Beyond it the bike slides wide.
const CORNER_GRIP = 23;
const SLIDE_RANGE = 0.35;           // overload at which hardly any steering is left
export const DRAFT_TOP = 0.09, DRAFT_ACCEL = 2.2;   // slipstream at full effect
const GRAVITY = 9.81;
const FLYING = 0.12;                // m above the road from which the tyres count as off the ground
const GEAR_STEPS = [0, 0.16, 0.31, 0.47, 0.63, 0.8];

export function createRider({ id, name, bike, s = 0, x = 0, isPlayer = false, color = 0xffffff, ai = null }) {
  return {
    id, name, bike, s, x, isPlayer, color, ai,
    speed: 0, vx: 0, lean: 0, yaw: 0,
    health: 100, maxHealth: 100, lastHitT: 99,
    state: 'ride', crashT: 0, crashCause: null,
    weapon: null,
    punchT: 0, punchSide: 0, punchCooldown: 0, punchWind: 0, punchReady: false,
    kickT: 0, kickSide: 0, kickCooldown: 0, kickWind: 0, kickReady: false,
    nitro: 0.5, boost: false, grip: 1,
    bikeDamage: 0, offroad: false,
    finished: false, finishTime: 0, place: 0, knockouts: 0,
    throttle: 0, brake: 0, steer: 0, gear: 1, rpm: 0,
    hitFlash: 0, wobble: 0,
    slide: 0, draft: 0, safeT: 0, cornerHelp: 1, style: null,
    air: 0, airT: 0, landed: null, y: null, vy: 0,
  };
}

export function topSpeedOf(r) {
  return r.bike.topSpeed * (1 - Math.min(100, r.bikeDamage) * 0.0015) * (r.speedFactor || 1) * (r.boost ? NITRO_TOP : 1) * (1 + DRAFT_TOP * (r.draft || 0)) * (r.tune ? 1 + r.tune.engine * 0.04 : 1);
}

// Fastest speed (m/s) at which the rider can hold the line in a bend of this curvature.
export function cornerSpeed(r, curve) {
  const k = Math.abs(curve);
  if (k < 1e-5) return Infinity;
  const tyres = r.tune ? r.tune.tyres : 0;
  return Math.sqrt(CORNER_GRIP * (r.cornerHelp || 1) * r.bike.handling * (r.grip ?? 1) * (1 + tyres * 0.05) / k);
}

// Bend ahead (or under the wheels) that limits the speed right now when braking with `decel`:
// { speed: allowed now, corner: speed for the bend itself, dir, dist } – speed is Infinity on open road.
const plan = { speed: Infinity, corner: Infinity, dir: 0, dist: 0 };
export function planCorner(r, track, decel, margin = 1) {
  plan.speed = plan.corner = Infinity; plan.dir = 0; plan.dist = 0;
  const reach = Math.min(420, (r.speed * r.speed) / (2 * decel) + 12);
  for (let d = 0; d <= reach; d += 8) {
    const curve = track.sample(r.s + d, tmp).curve;
    const v = cornerSpeed(r, curve) * margin;
    if (v === Infinity) continue;
    const now = Math.sqrt(v * v + 2 * decel * d);
    if (now < plan.speed) { plan.speed = now; plan.corner = v; plan.dir = Math.sign(curve); plan.dist = d; }
  }
  return plan;
}

// For the player's display: "brake now" for the next bend, or null when the speed is fine.
export function cornerWarning(r, track) {
  const p = planCorner(r, track, 10);
  return r.speed > p.speed ? { speed: p.corner, dir: p.dir, dist: p.dist } : null;
}

export function gearFor(speed, top) {
  const f = Math.max(0, Math.min(1, speed / top));
  let g = 1;
  for (let i = 1; i < GEAR_STEPS.length; i++) if (f >= GEAR_STEPS[i]) g = i + 1;
  return g;
}

export function rpmFor(speed, top) {
  const f = Math.max(0, Math.min(1, speed / top));
  const g = gearFor(speed, top);
  const lo = GEAR_STEPS[g - 1], hi = g < 6 ? GEAR_STEPS[g] : 1.0;
  const t = (f - lo) / Math.max(1e-6, hi - lo);
  return Math.max(0, Math.min(1, 0.3 + 0.7 * t));
}

const tmp = { x: 0, y: 0, z: 0, heading: 0, pitch: 0, curve: 0 };

export function stepRider(r, input, track, dt) {
  r.throttle = input.throttle; r.brake = input.brake; r.steer = input.steer;
  r.punchReady = false;
  r.punchStarted = false;
  r.kickReady = false;
  r.kickStarted = false;
  r.lastHitT += dt;
  r.hitFlash = Math.max(0, r.hitFlash - dt);
  r.safeT = Math.max(0, r.safeT - dt);
  r.landed = null;
  if (r.state !== 'ride' && r.state !== 'finished') return;

  track.sample(r.s, tmp);
  // Nitro: burns the tank while held, more top speed and a shove of acceleration.
  r.boost = !!input.nitro && r.nitro > 0.02 && r.state === 'ride' && !r.offroad;
  if (r.boost) r.nitro = Math.max(0, r.nitro - NITRO_USE * dt);
  else if (r.state === 'ride') r.nitro = Math.min(1, r.nitro + NITRO_REGEN * dt);   // refills slowly by itself
  const top = topSpeedOf(r);
  const tune = r.tune || { engine: 0, brakes: 0, tyres: 0 };
  const grip = (r.grip ?? 1) * (1 + tune.tyres * 0.04);
  const flying = r.air > FLYING;
  const edge = track.halfWidth + OFFROAD_MARGIN;
  r.offroad = Math.abs(r.x) > edge;

  // Longitudinal
  let a = 0;
  const f = r.speed / top;
  if (input.throttle > 0 && !flying) a += r.bike.accel * (1 + tune.engine * 0.05) * input.throttle * Math.max(0, 1 - f * f * f * f) * (f < 0.12 ? 1.25 : 1);
  if (r.boost && !flying) a += r.bike.accel * NITRO_ACCEL;
  if (!flying) a += DRAFT_ACCEL * r.draft * input.throttle;
  a -= 0.3 + r.speed * 0.008;                          // rolling + air drag
  if (!flying) a -= GRAVITY * Math.sin(tmp.pitch) * 0.55;   // hills
  a -= 5 * r.slide;                                    // sliding tyres scrub off speed
  if (input.brake > 0 && !flying) a -= 14 * input.brake * (1 + tune.brakes * 0.08) * Math.min(1, 0.55 + grip * 0.45);
  // above the top speed (nitro or slipstream just ended) the bike slows down to it, it doesn't stop dead
  const over = r.speed - top;
  r.speed = over > 0 ? Math.max(top, r.speed + Math.min(a, -9) * dt) : Math.min(top, r.speed + a * dt);
  if (r.offroad) {
    const cap = 0.45 * top;
    if (r.speed > cap) r.speed = Math.max(cap, r.speed - 16 * dt);
    r.wobble = Math.min(1, r.wobble + dt * 3);
  } else {
    r.wobble = Math.max(0, r.wobble - dt * 2);
  }
  r.speed = Math.max(0, r.speed);

  // Lateral: steering sets a target lateral speed, curves push outward.
  const steerRate = (2.6 + r.speed * 0.085) * r.bike.handling * (1 + tune.tyres * 0.03) * Math.min(1, r.speed / 6) * (0.7 + 0.3 * Math.min(1, grip));
  let target = input.steer * steerRate, hold = 7;
  // too fast for the bend: less and less of the steering into it is left, so the bike runs wide
  const load = (r.speed / cornerSpeed(r, tmp.curve)) ** 2;
  r.slide = flying ? 0 : Math.max(0, Math.min(1, (load - 1) / SLIDE_RANGE));
  if (target * tmp.curve > 0) target *= 1 - 0.9 * r.slide;
  if (flying) { target *= 0.2; hold = 0.8; }            // nothing to push against in the air
  r.vx += (target - r.vx) * Math.min(1, hold * dt * Math.min(1, grip));
  r.vx -= tmp.curve * r.speed * r.speed * CENTRIFUGAL * dt;
  r.x += r.vx * dt;
  const limit = track.halfWidth + 9;
  if (r.x > limit) { r.x = limit; r.vx = Math.min(0, r.vx); }
  if (r.x < -limit) { r.x = -limit; r.vx = Math.max(0, r.vx); }

  r.s += r.speed * dt;
  stepAir(r, track, dt);

  // Visuals
  const turnLean = Math.atan2(r.speed * r.speed * tmp.curve, 9.81) + r.vx * 0.045;
  const targetLean = Math.max(-0.75, Math.min(0.75, turnLean));
  r.lean += (targetLean - r.lean) * Math.min(1, 6 * dt);
  r.yaw = Math.atan2(r.vx, Math.max(4, r.speed));
  r.gear = gearFor(r.speed, top);
  r.rpm = rpmFor(r.speed, top);

  // Health regenerates slowly when not being hit.
  if (r.lastHitT > 3 && r.health < r.maxHealth) r.health = Math.min(r.maxHealth, r.health + 2.5 * dt);

  // Punching
  r.punchCooldown = Math.max(0, r.punchCooldown - dt);
  if (r.punchT > 0) {
    r.punchT = Math.max(0, r.punchT - dt);
    if (r.punchWind > 0) {
      r.punchWind -= dt;
      if (r.punchWind <= 0) r.punchReady = true;
    }
    if (r.punchT === 0) r.punchSide = 0;
  } else if (input.punch && r.punchCooldown <= 0 && r.state === 'ride' && r.kickT <= 0) {
    r.punchSide = input.punch > 0 ? 1 : -1;
    r.punchT = PUNCH_TIME;
    r.punchWind = PUNCH_WINDUP;
    r.punchStarted = true;
    r.punchCooldown = cooldownOf(r);
    r.safeT = 0;   // whoever attacks can be hit again
  }

  // Kicking (can't kick while swinging)
  r.kickCooldown = Math.max(0, r.kickCooldown - dt);
  if (r.kickT > 0) {
    r.kickT = Math.max(0, r.kickT - dt);
    if (r.kickWind > 0) {
      r.kickWind -= dt;
      if (r.kickWind <= 0) r.kickReady = true;
    }
    if (r.kickT === 0) r.kickSide = 0;
  } else if (input.kick && r.kickCooldown <= 0 && r.state === 'ride' && r.punchT <= 0) {
    r.kickSide = input.kick > 0 ? 1 : -1;
    r.kickT = KICK_TIME;
    r.kickWind = KICK_WINDUP;
    r.kickStarted = true;
    r.kickCooldown = KICK.cooldown;
    r.safeT = 0;
    r.speed *= 0.99;
  }
}

// Height above the road: when the road drops away faster than the bike can fall, it takes off.
function stepAir(r, track, dt) {
  track.sample(r.s, tmp);
  const roadVy = r.speed * Math.sin(tmp.pitch);
  // first step, or put somewhere else on the track: start on the ground
  if (r.y === null || Math.abs(r.s - r.airS) > r.speed * dt * 2 + 1) { r.y = tmp.y; r.vy = roadVy; r.air = 0; r.airT = 0; }
  r.airS = r.s;
  // stronger pull the higher it gets: big hills give a long hop, not a flight
  const g = GRAVITY + 30 * Math.max(0, r.air - 0.6);
  r.y += r.vy * dt - 0.5 * g * dt * dt;
  r.vy -= g * dt;
  r.air = r.y - tmp.y;
  if (r.air > 1e-4) { r.airT += dt; return; }
  if (r.airT > 0.2) {
    r.landed = { airT: r.airT, impact: Math.max(0, roadVy - r.vy) };
    r.wobble = Math.min(1, r.wobble + r.landed.impact * 0.08);
  }
  r.y = tmp.y; r.vy = roadVy; r.air = 0; r.airT = 0;
}
