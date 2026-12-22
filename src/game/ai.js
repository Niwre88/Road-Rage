// Computer riders: hold a line, dodge traffic, attack whoever is next to them.
import { findTarget, findKickTarget } from './combat.js';
import { LANES } from './traffic.js';
import { planCorner } from './rider.js';

const CENTRIFUGAL = 0.5;
const tmp = { x: 0, y: 0, z: 0, heading: 0, pitch: 0, curve: 0 };
const ALL_LANES = [...LANES.oncoming, ...LANES.same];

export function makeBrain(profile, rng) {
  return {
    skill: profile.skill, aggression: profile.aggression,
    laneX: ALL_LANES[2 + Math.floor(rng() * 2)] + (rng() - 0.5),
    laneTimer: 2 + rng() * 6,
    punchDelay: 0, kickDelay: 1, cop: !!profile.cop, grudge: null,
  };
}

function laneBlocked(race, r, laneX, lookAhead) {
  for (const c of race.traffic ? race.traffic.cars : []) {
    if (Math.abs(c.x - laneX) > c.width / 2 + 1.1) continue;
    const ds = c.s - r.s;
    const closing = c.dir > 0 ? r.speed - c.speed : r.speed + c.speed;
    if (ds > -c.len && ds < Math.max(12, closing * lookAhead)) return true;
  }
  return false;
}

// Nearest person on the road (online there can be several).
function nearestHuman(r, race) {
  let best = null, bd = Infinity;
  for (const o of race.riders) {
    if (!(o.isPlayer || o.human) || o === r || o.finished) continue;
    const d = Math.abs(o.s - r.s);
    if (d < bd) { bd = d; best = o; }
  }
  return best;
}
export const ARREST_SPEED = 15;     // m/s: slower than this next to the police and they grab you

export function aiInput(r, race, dt) {
  const b = r.ai;
  // how each style likes to fight: chance to swing / to kick
  const style = r.style;
  const fists = style === 'runner' ? 0.08 : style === 'kicker' ? 0.06 : style === 'blocker' ? 0.6 : 1;
  const feet = style === 'runner' ? 0.05 : style === 'kicker' ? 3.5 : 1;
  const rng = race.rng;
  const track = race.track;
  const player = race.player;
  track.sample(r.s + r.speed * 0.4, tmp);
  const top = r.bike.topSpeed * (1 - Math.min(100, r.bikeDamage) * 0.0015);

  // Rubber band: keep the pack near the player so the race stays exciting.
  let factor = 0.84 + 0.14 * b.skill + 0.015 * (race.level - 1);
  if (!b.cop && player && !player.finished) {
    const gap = r.s - player.s;
    if (gap > 220) factor *= 0.92;
    else if (gap < -160) factor *= 1.07;
  }
  if (b.cop) factor = 1.03 * (player ? Math.max(1, player.bike.topSpeed / r.bike.topSpeed) : 1);
  r.speedFactor = Math.min(1.12, factor);
  let targetSpeed = top * r.speedFactor * (1 + 0.05 * (r.draft || 0));
  // brake for bends: better riders dare to carry more speed (everybody stays below the limit)
  const cornerV = planCorner(r, track, 6, 0.9 + 0.07 * b.skill).speed;

  // Lane choice: wander, dodge traffic.
  b.laneTimer -= dt;
  if (b.laneTimer <= 0) {
    b.laneTimer = 3 + rng() * 6;
    b.laneX = ALL_LANES[Math.floor(rng() * 4)] * 0.9 + (rng() - 0.5) * 1.2;
  }
  let targetX = b.laneX;
  // Unarmed riders swerve for a weapon lying ahead; anyone low on nitro takes a can.
  for (const pk of race.pickups || []) {
    const ahead = pk.s - r.s;
    if (pk.takenT > 0 || ahead < 4 || ahead > 45) continue;
    if ((pk.kind === 'nitro' && r.nitro < 0.5) || (pk.kind !== 'nitro' && !r.weapon)) { targetX = pk.x; break; }
  }
  const human = nearestHuman(r, race);
  let flee = false, blocking = false;
  if (human && human.state === 'ride') {
    const ds = human.s - r.s;
    // runners (and a thief with fresh loot) keep to the other side of the road and pull away
    if ((style === 'runner' || (style === 'thief' && r.stolenFrom !== undefined)) && Math.abs(ds) < 16) {
      flee = true;
      targetX = human.x > (r.x > human.x ? 2.2 : -0.5) ? -1.9 : 5.6;
      targetSpeed *= 1.04;
    }
    // blockers sit in front of you for a few seconds, then open the door again
    if (style === 'blocker' && ds < -3 && ds > -24 && (race.time + r.id * 2.3) % 9 < 5) {
      blocking = true;
      targetX = Math.max(-5.6, Math.min(5.6, human.x));
      targetSpeed = Math.min(targetSpeed, human.speed + 2);
    }
  }
  // Police roadblock ahead: aim for the gap and slow down.
  const block = (race.roadblocks || []).find((bl) => bl.s - r.s > -5 && bl.s - r.s < 170);
  if (block) {
    targetX = block.gap;
    if (block.s - r.s < 90) targetSpeed = Math.min(targetSpeed, top * 0.7);
  }
  if (laneBlocked(race, r, targetX, 2.2)) {
    let best = targetX, bestCost = Infinity;
    for (const lx of block ? [...ALL_LANES, block.gap] : ALL_LANES) {
      const cost = (laneBlocked(race, r, lx, 2.2) ? 100 : 0) + Math.abs(lx - r.x) * 0.3 + (lx < 0 ? 0.8 : 0);
      if (cost < bestCost) { bestCost = cost; best = lx; }
    }
    targetX = best; b.laneX = best;
    if (bestCost >= 100) targetSpeed *= 0.6;
  }

  // Combat: close in on a nearby opponent and swing.
  let punch = 0, engaged = false;
  b.punchDelay -= dt;
  b.ramWait = Math.max(0, (b.ramWait || 0) - dt);
  const victim = b.cop ? human : flee ? null : pickVictim(r, race, b.grudge || 0);
  if (victim && victim.state === 'ride') {
    const ds = victim.s - r.s;
    const dx = victim.x - r.x;
    // a rival with a grudge goes for you much more eagerly
    const eager = b.cop ? 1 : victim.isPlayer && b.grudge ? Math.min(1, Math.max(b.aggression, 0.55) + b.grudge * 0.1) : b.aggression;
    // decide for a second or two whether to go for them (not anew in every frame)
    b.engageT = (b.engageT || 0) - dt;
    if (b.engageT <= 0) { b.engageT = 1 + rng(); b.engaged = rng() < eager * 0.9; }
    if (Math.abs(ds) < 14 && b.engaged && !blocking) {
      engaged = true;
      const side = dx >= 0 ? 1 : -1;
      targetX = victim.x - side * 1.35;
      if (style === 'rammer' && b.ramWait <= 0) targetX = victim.x + side * 0.6;                       // straight into them
      if (style === 'kicker') targetX = victim.x - (victim.x >= 0 ? 1 : -1) * 1.2;                       // from the inside, towards the ditch
      // wait for a person who is a bit slower, so there is a fight at all
      targetSpeed = Math.max(targetSpeed * (victim.isPlayer || victim.human ? 0.58 : 0.9), victim.speed + ds * 0.8);
      targetSpeed = Math.min(targetSpeed, top * r.speedFactor);
    }
    if (b.cop && ds > 0) targetSpeed = top * r.speedFactor;
    for (const side of [-1, 1]) {
      const t = findTarget(r, side, [victim]);
      if (t && b.punchDelay <= 0 && rng() < eager * fists * dt * 3.2) {
        punch = side;
        b.punchDelay = 0.7 + (1 - eager) * 1.2;
      }
    }
  }
  if (!punch && !flee && b.punchDelay <= 0 && b.aggression > 0.3) {
    for (const side of [-1, 1]) {
      if (findTarget(r, side, race.riders) && rng() < b.aggression * fists * dt * 1.8) { punch = side; b.punchDelay = 0.9; }
    }
  }

  // Kick whoever is right next to us, especially close to the rails or oncoming lane.
  let kick = 0;
  b.kickDelay -= dt;
  if (b.kickDelay <= 0 && r.punchT <= 0 && !b.cop) {
    for (const side of [-1, 1]) {
      const t = findKickTarget(r, side, race.riders);
      const danger = t ? Math.abs(t.x) > race.track.halfWidth - 2 || t.x < -1 : false;
      if (t && rng() < b.aggression * feet * dt * (danger ? 4 : 1.4)) { kick = side; b.kickDelay = style === 'kicker' ? 0.9 + rng() * 1.2 : 1.4 + rng() * 2; break; }
    }
  }
  // Police: somebody lies on the road or crawls along? Stop beside them for the arrest.
  let grab = false;
  if (b.cop && human && !human.finished && (human.state === 'crash' || human.speed < ARREST_SPEED) && Math.abs(human.s - r.s) < 90) {
    const ds = human.s - r.s;
    grab = true;
    targetX = human.x + (r.x >= human.x ? 1.8 : -1.8);
    targetSpeed = ds > 3 ? Math.min(targetSpeed, human.speed + Math.sqrt(2 * 7 * (ds - 3))) : human.speed * 0.8;
  }
  targetSpeed = Math.min(targetSpeed, cornerV);
  // Nitro on straights when far enough behind the leader or to catch the player.
  const straight = Math.abs(tmp.curve) < 0.004;
  const nitro = !b.cop && straight && r.speed < cornerV - 4 && r.nitro > (flee ? 0.1 : 0.35) && !r.finished && (b.boosting || rng() < dt * (flee ? 1.5 : 0.25 * b.skill));
  b.boosting = nitro && r.nitro > 0.05;

  // Steering controller with curve feed-forward.
  const steerRate = Math.max(0.5, (2.6 + r.speed * 0.085) * r.bike.handling * Math.min(1, r.speed / 6));
  track.sample(r.s, tmp);
  const desiredVx = Math.max(-5, Math.min(5, (targetX - r.x) * 1.4));
  const steer = Math.max(-1, Math.min(1, (desiredVx + (tmp.curve * r.speed * r.speed * CENTRIFUGAL) / 7) / steerRate));

  if (r.finished) {
    targetSpeed = Math.max(0, 30 * (1 - (r.s - race.finishS) / 200));
    punch = 0;
  }
  const throttle = r.speed < targetSpeed ? 1 : 0.1;
  const brake = grab && r.speed > targetSpeed + 1 ? 1 : r.speed > cornerV + 0.5 ? 0.75 : r.speed > targetSpeed + (engaged ? 1.5 : 4) ? 0.6 : r.finished && r.speed > targetSpeed ? 0.4 : 0;
  return { throttle, brake, steer, punch, kick, nitro };
}

function pickVictim(r, race, grudge = 0) {
  let best = null, bestD = 12 + grudge * 4;
  for (const o of race.riders) {
    if (o === r || o.state !== 'ride') continue;
    const d = Math.abs(o.s - r.s) + Math.abs(o.x - r.x) * 0.5 - (o.isPlayer ? 3 + grudge * 4 : 0);
    if (d < bestD) { bestD = d; best = o; }
  }
  return best;
}
