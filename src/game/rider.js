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
  };
}

export function topSpeedOf(r) {
  return r.bike.topSpeed * (1 - Math.min(100, r.bikeDamage) * 0.0015) * (r.speedFactor || 1) * (r.boost ? NITRO_TOP : 1) * (r.tune ? 1 + r.tune.engine * 0.04 : 1);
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
  if (r.state !== 'ride' && r.state !== 'finished') return;

  track.sample(r.s, tmp);
  // Nitro: burns the tank while held, more top speed and a shove of acceleration.
  r.boost = !!input.nitro && r.nitro > 0.02 && r.state === 'ride' && !r.offroad;
  if (r.boost) r.nitro = Math.max(0, r.nitro - NITRO_USE * dt);
  else if (r.state === 'ride') r.nitro = Math.min(1, r.nitro + NITRO_REGEN * dt);   // refills slowly by itself
  const top = topSpeedOf(r);
  const tune = r.tune || { engine: 0, brakes: 0, tyres: 0 };
  const grip = (r.grip ?? 1) * (1 + tune.tyres * 0.04);
  const edge = track.halfWidth + OFFROAD_MARGIN;
  r.offroad = Math.abs(r.x) > edge;

  // Longitudinal
  let a = 0;
  const f = r.speed / top;
  if (input.throttle > 0) a += r.bike.accel * (1 + tune.engine * 0.05) * input.throttle * Math.max(0, 1 - f * f * f * f) * (f < 0.12 ? 1.25 : 1);
  if (r.boost) a += r.bike.accel * NITRO_ACCEL;
  a -= 0.3 + r.speed * 0.008;                          // rolling + air drag
  a -= 9.81 * Math.sin(tmp.pitch) * 0.55;             // hills
  if (input.brake > 0) a -= 14 * input.brake * (1 + tune.brakes * 0.08) * Math.min(1, 0.55 + grip * 0.45);
  r.speed += a * dt;
  if (r.offroad) {
    const cap = 0.45 * top;
    if (r.speed > cap) r.speed = Math.max(cap, r.speed - 16 * dt);
    r.wobble = Math.min(1, r.wobble + dt * 3);
  } else {
    r.wobble = Math.max(0, r.wobble - dt * 2);
  }
  r.speed = Math.max(0, Math.min(r.speed, top));

  // Lateral: steering sets a target lateral speed, curves push outward.
  const steerRate = (2.6 + r.speed * 0.085) * r.bike.handling * (1 + tune.tyres * 0.03) * Math.min(1, r.speed / 6) * (0.7 + 0.3 * Math.min(1, grip));
  const target = input.steer * steerRate;
  r.vx += (target - r.vx) * Math.min(1, 7 * dt * Math.min(1, grip));
  r.vx -= tmp.curve * r.speed * r.speed * CENTRIFUGAL * dt;
  r.x += r.vx * dt;
  const limit = track.halfWidth + 9;
  if (r.x > limit) { r.x = limit; r.vx = Math.min(0, r.vx); }
  if (r.x < -limit) { r.x = -limit; r.vx = Math.max(0, r.vx); }

  r.s += r.speed * dt;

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
    r.speed *= 0.99;
  }
}
