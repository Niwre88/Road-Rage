// Punches, weapons and crashes.
export const CRASH_TIME = 2.8;
// All weapons: reach (m sideways), damage range, cooldown (s), heavy = big swing sound/shake.
export const WEAPONS = {
  none:    { name: 'Faust',          reach: 2.4, damage: [9, 14],  cooldown: 0.5,  heavy: false },
  club:    { name: 'Knüppel',        reach: 2.9, damage: [18, 26], cooldown: 0.62, heavy: false },
  chain:   { name: 'Kette',          reach: 3.2, damage: [16, 23], cooldown: 0.6,  heavy: false },
  bat:     { name: 'Baseballschläger', reach: 3.1, damage: [21, 30], cooldown: 0.7,  heavy: true },
  pipe:    { name: 'Eisenrohr',      reach: 3.0, damage: [24, 33], cooldown: 0.78, heavy: true },
  crowbar: { name: 'Brecheisen',     reach: 2.8, damage: [22, 31], cooldown: 0.72, heavy: true },
  baton:   { name: 'Schlagstock',    reach: 2.8, damage: [17, 24], cooldown: 0.58, heavy: false },
};
export const RIVAL_WEAPONS = ['club', 'chain', 'bat', 'pipe', 'crowbar'];
export const WEAPON_NAMES = Object.fromEntries(Object.entries(WEAPONS).map(([k, w]) => [k, w.name]));
export const WEAPON_ICONS = { club: '🏏', chain: '⛓', bat: '⚾', pipe: '🔧', crowbar: '🪝', baton: '🚔' };
export const SNATCH_CHANCE = 0.45;

// Kick: short reach, little damage, but shoves the target sideways (into rails, traffic, the ditch).
export const KICK = { reach: 2.0, damage: [5, 9], push: 6.5, balanceLoss: 0.18, cooldown: 1.0 };
// Nitro charge earned in fights (0..1 = full tank).
export const NITRO_GAIN = { hit: 0.16, ko: 0.45, kick: 0.12, pickup: 0.5 };
const addNitro = (r, v) => { r.nitro = Math.min(1, (r.nitro || 0) + v); };

const weaponOf = (r) => WEAPONS[r.weapon] || WEAPONS.none;
export const cooldownOf = (r) => weaponOf(r).cooldown;

export function findTarget(attacker, side, riders) {
  const reach = weaponOf(attacker).reach;
  let best = null, bestD = Infinity;
  for (const t of riders) {
    if (t === attacker || t.state !== 'ride') continue;
    const ds = Math.abs(t.s - attacker.s);
    if (ds >= 2.2) continue;
    const lat = (t.x - attacker.x) * side;
    if (lat < 0.5 || lat > reach) continue;
    const d = ds + Math.abs(lat - 1.3);
    if (d < bestD) { bestD = d; best = t; }
  }
  return best;
}

export function resolvePunch(attacker, side, riders, rng = Math.random) {
  const target = findTarget(attacker, side, riders);
  if (!target) return null;
  const [lo, hi] = weaponOf(attacker).damage;
  const targetSwinging = target.punchT > 0 && !!target.weapon;
  const damage = Math.round((lo + (hi - lo) * rng()) * (attacker.isPlayer ? 1.3 : 1));
  target.health = Math.max(0, target.health - damage);
  target.lastHitT = 0;
  target.hitFlash = 0.3;
  target.vx += side * 2.6;
  target.wobble = Math.min(1, target.wobble + 0.6);
  let knockedOut = false, weaponTaken = null;
  if (target.health <= 0) {
    knockedOut = true;
    crash(target, 'knockout', side);
    attacker.knockouts++;
  }
  // Take the weapon from a knocked-out rider, or snatch it out of a swinging arm (dropping your own).
  if (target.weapon && (knockedOut || (targetSwinging && rng() < SNATCH_CHANCE))) {   // replaces the attacker's own
    weaponTaken = target.weapon;
    attacker.weapon = target.weapon;
    target.weapon = null;
  }
  addNitro(attacker, knockedOut ? NITRO_GAIN.ko : NITRO_GAIN.hit);
  return { target, damage, knockedOut, weaponTaken, weapon: attacker.weapon };
}

export function findKickTarget(attacker, side, riders) {
  let best = null, bestD = Infinity;
  for (const t of riders) {
    if (t === attacker || t.state !== 'ride') continue;
    const ds = Math.abs(t.s - attacker.s);
    if (ds >= 2.0) continue;
    const lat = (t.x - attacker.x) * side;
    if (lat < 0.4 || lat > KICK.reach) continue;
    const d = ds + Math.abs(lat - 1.1);
    if (d < bestD) { bestD = d; best = t; }
  }
  return best;
}

export function resolveKick(attacker, side, riders, rng = Math.random) {
  const target = findKickTarget(attacker, side, riders);
  if (!target) return null;
  const [lo, hi] = KICK.damage;
  const damage = Math.round(lo + (hi - lo) * rng());
  target.health = Math.max(0, target.health - damage);
  target.lastHitT = 0;
  target.hitFlash = 0.25;
  target.vx += side * KICK.push;
  target.wobble = Math.min(1, target.wobble + 0.9);
  let knockedOut = false;
  if (target.health <= 0) { knockedOut = true; attacker.knockouts++; crash(target, 'knockout', side); }
  else if (target.speed > 15 && rng() < KICK.balanceLoss) crash(target, 'kick', side);
  addNitro(attacker, knockedOut ? NITRO_GAIN.ko : NITRO_GAIN.kick);
  return { target, damage, knockedOut, weaponTaken: null, weapon: null, kick: true, crashed: target.state === 'crash' };
}

export function crash(r, cause, side = 0) {
  if (r.state === 'crash') return;
  r.state = 'crash';
  r.crashT = 0;
  r.crashCause = cause;
  r.crashSide = side || (r.vx >= 0 ? 1 : -1);
  r.crashSpeed = r.speed;
  r.crashX = r.x;
  r.punchT = 0; r.punchSide = 0; r.punchWind = 0;
  r.kickT = 0; r.kickSide = 0; r.kickWind = 0;
  r.boost = false;
}

export function updateCrash(r, track, dt) {
  if (r.state !== 'crash') return false;
  r.crashT += dt;
  r.speed = Math.max(0, r.speed - 20 * dt);
  r.s += r.speed * dt;
  r.x += r.crashSide * Math.min(r.speed, 8) * 0.25 * dt;
  r.lean = Math.min(1.5, r.lean + dt * 4);
  if (r.crashT >= CRASH_TIME) {
    r.state = r.finished ? 'finished' : 'ride';
    r.speed = 0;
    r.vx = 0;
    r.lean = 0;
    r.x = Math.max(-(track.halfWidth - 1), Math.min(track.halfWidth - 1, r.x));
    r.bikeDamage = Math.min(100, r.bikeDamage + (r.crashCause === 'car' ? 18 : 12));
    r.health = Math.max(r.health, 70);
    return true;
  }
  return false;
}
