import { mulberry32, randRange } from './rng.js';

// Speeds in m/s (x3.6 = km/h). accel in m/s² at low speed, handling = steering factor.
export const BIKES = [
  { id: 'falke', name: 'Falke 250', price: 0, topSpeed: 50, accel: 7.0, handling: 1.0, durability: 100, color: 0xd8342c, accent: 0xf2f2f2, cls: 'Einsteiger' },
  { id: 'viper', name: 'Viper 400', price: 2500, topSpeed: 56, accel: 7.8, handling: 1.06, durability: 110, color: 0x2a9d48, accent: 0x111111, cls: 'Einsteiger' },
  { id: 'nomad', name: 'Nomad 600', price: 6000, topSpeed: 61, accel: 8.6, handling: 1.0, durability: 135, color: 0x2a62c9, accent: 0xffffff, cls: 'Sport' },
  { id: 'blitz', name: 'Blitz 750', price: 12000, topSpeed: 67, accel: 9.5, handling: 1.12, durability: 120, color: 0xf2b705, accent: 0x111111, cls: 'Sport' },
  { id: 'titan', name: 'Titan 1000', price: 22000, topSpeed: 73, accel: 10.4, handling: 1.02, durability: 155, color: 0x8b1fd1, accent: 0xffd23f, cls: 'Superbike' },
  { id: 'phantom', name: 'Phantom R', price: 40000, topSpeed: 80, accel: 11.5, handling: 1.15, durability: 145, color: 0x1b1b1f, accent: 0xff4d2e, cls: 'Superbike' },
];
export const bikeById = (id) => BIKES.find((b) => b.id === id) || BIKES[0];

export const TRACKS = [
  { id: 'gruenland', name: 'Grünland-Tour', theme: 'meadow', seed: 1101, curviness: 1.0, hilliness: 1.0, rails: 0.3, waterSide: 0, desc: 'Sanfte Hügel, Weiden und Dörfer.' },
  { id: 'kueste', name: 'Küstenstraße', theme: 'coast', seed: 2207, curviness: 1.2, hilliness: 0.6, rails: 0.5, waterSide: -1, desc: 'Meer, Klippen und enge Kurven.' },
  { id: 'canyon', name: 'Roter Canyon', theme: 'desert', seed: 3313, curviness: 0.8, hilliness: 1.4, rails: 0.2, waterSide: 0, desc: 'Lange Geraden durch die Wüste.' },
  { id: 'waldpass', name: 'Waldpass', theme: 'forest', seed: 4421, curviness: 1.35, hilliness: 1.6, rails: 0.6, waterSide: 0, desc: 'Steile Bergstraße zwischen Tannen.' },
  { id: 'abendroute', name: 'Abendroute', theme: 'dusk', seed: 5531, curviness: 1.1, hilliness: 1.0, rails: 0.25, waterSide: 0, desc: 'Felder im Sonnenuntergang.' },
  { id: 'stadtring', name: 'Stadtring', theme: 'city', seed: 6607, curviness: 0.95, hilliness: 0.35, rails: 0.45, waterSide: 0, desc: 'Hochhäuser, Laternen und harte Ecken.' },
  { id: 'schneepass', name: 'Schneepass', theme: 'snow', seed: 7717, curviness: 1.3, hilliness: 1.7, rails: 0.75, waterSide: 0, grip: 0.88, desc: 'Verschneite Serpentinen – rutschig!' },
  { id: 'autobahn', name: 'Autobahn', theme: 'autobahn', seed: 8803, curviness: 0.55, hilliness: 0.45, rails: 1.0, waterSide: 0, traffic: 2.2, desc: 'Vollgas zwischen Lastern und Pendlern.' },
];
// Tracks you need on the podium (top 3) to move up a level.
export const TRACKS_TO_ADVANCE = 5;
export const trackById = (id) => TRACKS.find((t) => t.id === id) || TRACKS[0];

export const LEVEL_COUNT = 5;
export const trackLength = (level) => 3200 + 700 * (Math.min(Math.max(level, 1), LEVEL_COUNT) - 1);

// Rival riders: skill 0..1 (speed + line), aggression 0..1 (how often they attack), weapon chance.
// style: how they fight – brawler (swings), rammer (rides into you), kicker (shoves you off the road),
// blocker (cuts in front of you), runner (keeps away), thief (starts unarmed, wants your weapon).
export const RIVALS = [
  { name: 'Kralle', color: 0xe63946, skill: 0.75, aggression: 0.9, weapon: 0.6, style: 'thief' },
  { name: 'Rocco', color: 0xffb703, skill: 0.65, aggression: 0.7, weapon: 0.4, style: 'brawler' },
  { name: 'Mara', color: 0x8ecae6, skill: 0.85, aggression: 0.35, weapon: 0.1, style: 'runner' },
  { name: 'Dusty', color: 0xbc6c25, skill: 0.55, aggression: 0.6, weapon: 0.3, style: 'kicker' },
  { name: 'Vex', color: 0x7209b7, skill: 0.9, aggression: 0.55, weapon: 0.3, style: 'blocker' },
  { name: 'Bruno', color: 0x6a994e, skill: 0.5, aggression: 0.95, weapon: 0.8, style: 'brawler' },
  { name: 'Lena', color: 0xff70a6, skill: 0.8, aggression: 0.45, weapon: 0.2, style: 'runner' },
  { name: 'Tank', color: 0x495057, skill: 0.45, aggression: 1.0, weapon: 0.9, style: 'rammer' },
  { name: 'Silva', color: 0xadb5bd, skill: 0.7, aggression: 0.5, weapon: 0.2, style: 'blocker' },
  { name: 'Jojo', color: 0x06d6a0, skill: 0.6, aggression: 0.4, weapon: 0.1, style: 'runner' },
  { name: 'Grizzly', color: 0x582f0e, skill: 0.62, aggression: 0.85, weapon: 0.7, style: 'rammer' },
  { name: 'Nico', color: 0x00b4d8, skill: 0.72, aggression: 0.6, weapon: 0.3, style: 'kicker' },
  { name: 'Raven', color: 0x212529, skill: 0.88, aggression: 0.7, weapon: 0.5, style: 'thief' },
  { name: 'Sputnik', color: 0xf77f00, skill: 0.58, aggression: 0.5, weapon: 0.2, style: 'brawler' },
];

export const STYLES = {
  brawler: { name: 'Schläger' }, rammer: { name: 'Rammer' }, kicker: { name: 'Treter' },
  blocker: { name: 'Blocker' }, runner: { name: 'Ausreißer' }, thief: { name: 'Dieb' },
};

// A short crest on a straight: fast riders take off over it.
const CREST_LEN = 40, CREST_H = 2.4;
function addCrests(segs, rng) {
  const out = [];
  let left = 3;
  segs.forEach((g, i) => {
    const last = i === segs.length - 1;
    const fits = i > 0 && !g.curve && g.len >= 2 * CREST_LEN + 60
      && Math.abs(g.hill) / (g.len - 2 * CREST_LEN) < 0.045;   // otherwise the rest of the slope gets too steep
    if (!fits || !(last || (left > 1 && rng() < 0.7))) { out.push(g); return; }
    left--;
    const rest = g.len - 2 * CREST_LEN, before = last ? 40 : rest / 2;
    // the slope of the straight itself is kept on the parts around the crest
    out.push({ len: before, curve: 0, hill: g.hill * before / rest });
    out.push({ len: CREST_LEN, curve: 0, hill: CREST_H }, { len: CREST_LEN, curve: 0, hill: -CREST_H });
    out.push({ len: rest - before, curve: 0, hill: g.hill * (rest - before) / rest });
  });
  return out;
}

const MAX_HEADING = 1.25;
// Builds the curve/hill layout of a track for a level. Deterministic per track+level.
export function makeSegments(track, level) {
  const rng = mulberry32(track.seed * 31 + level * 977);
  const total = trackLength(level);
  const segs = [{ len: 160, curve: 0, hill: 0 }];
  let used = 160, heading = 0, elev = 0;
  const endStraight = 260;
  while (used < total - endStraight - 120) {
    const room = total - endStraight - used;
    let len, curve = 0, hill = 0;
    if (rng() < 0.38) {
      len = randRange(rng, 90, 260);
    } else {
      len = randRange(rng, 140, 420);
      const k = randRange(rng, 0.0025, 0.0105) * track.curviness * (level >= 3 ? 1.12 : 1);
      let sign = rng() < 0.5 ? -1 : 1;
      if (heading > 0.6) sign = -1; else if (heading < -0.6) sign = 1;
      curve = k * sign;
    }
    len = Math.min(len, room);
    // The road always keeps heading "forward" (|heading| < ~72°): it can never loop back,
    // cross itself or pass close to an earlier stretch. Clip the bend to the turn that is left.
    if (curve) {
      const left = Math.max(0.15, MAX_HEADING - heading * Math.sign(curve));
      const turn = Math.abs(curve) * len * 0.82;
      if (turn > left) curve *= left / turn;
    }
    if (rng() < 0.65) {
      hill = randRange(rng, -1, 1) * track.hilliness * len * 0.07;
      if (elev + hill > 70) hill = -Math.abs(hill);
      if (elev + hill < -30) hill = Math.abs(hill);
    }
    segs.push({ len, curve, hill });
    heading += curve * len * 0.82;
    elev += hill;
    used += len;
  }
  segs.push({ len: total - used, curve: 0, hill: 0 });
  return addCrests(segs, mulberry32(track.seed * 17 + level * 311));
}
