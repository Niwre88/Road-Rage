// Punches, weapons and crashes.
export const CRASH_TIME = 2.8;
const REACH = { none: 2.4, club: 2.9, chain: 3.1 };
const DAMAGE = { none: [9, 14], club: [18, 26], chain: [16, 23] };
export const WEAPON_NAMES = { club: 'Knüppel', chain: 'Kette' };

export function findTarget(attacker, side, riders) {
  const reach = REACH[attacker.weapon || 'none'];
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
  const [lo, hi] = DAMAGE[attacker.weapon || 'none'];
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
    if (target.weapon && !attacker.weapon) {
      weaponTaken = target.weapon;
      attacker.weapon = target.weapon;
      target.weapon = null;
    }
  }
  return { target, damage, knockedOut, weaponTaken, weapon: attacker.weapon };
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
