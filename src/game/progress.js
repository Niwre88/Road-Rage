import { BIKES, TRACKS, LEVEL_COUNT, TRACKS_TO_ADVANCE, bikeById } from '../core/data.js';

const KEY = 'road-rage-save';
const VERSION = 1;

export function newSave() {
  return {
    version: VERSION,
    money: 750,
    level: 1,
    bikeId: BIKES[0].id,
    bikeDamage: 0,
    results: {},
    tune: { engine: 0, brakes: 0, tyres: 0 },
    paint: null,
    best: {},          // 'trackId:level' -> best finishing time (s)
    rivals: {},        // rival name -> { grudge, theirKOs, yourKOs, met }
    champion: false,
    stats: { races: 0, wins: 0, knockouts: 0, busted: 0 },
    settings: { sound: true, music: true, view: 'chase', quality: 'auto', touchLayout: 'buttons', autoGas: true, vibration: true },
  };
}

function valid(s) {
  return s && typeof s === 'object' && s.version === VERSION &&
    Number.isFinite(s.money) && Number.isInteger(s.level) && s.level >= 1 && s.level <= LEVEL_COUNT &&
    typeof s.bikeId === 'string' && Number.isFinite(s.bikeDamage) && s.results && typeof s.results === 'object';
}

export function loadSave(storage) {
  try {
    const raw = storage && storage.getItem(KEY);
    if (!raw) return newSave();
    const s = JSON.parse(raw);
    if (!valid(s)) return newSave();
    const base = newSave();
    return { ...base, ...s, stats: { ...base.stats, ...s.stats }, settings: { ...base.settings, ...s.settings }, tune: { ...base.tune, ...s.tune } };
  } catch {
    return newSave();
  }
}

export function writeSave(storage, save) {
  try { storage && storage.setItem(KEY, JSON.stringify(save)); } catch { /* storage full or blocked */ }
}

const PRIZES = [0, 1000, 650, 400];
export function prizeFor(place, level) {
  const base = PRIZES[place] || 0;
  return Math.round(base * (1 + 0.6 * (level - 1)));
}

export function levelComplete(save) {
  const r = save.results[save.level] || {};
  return TRACKS.filter((t) => r[t.id] && r[t.id] <= 3).length >= TRACKS_TO_ADVANCE;
}

export function repairCost(save) {
  const bike = bikeById(save.bikeId);
  return Math.round(save.bikeDamage * (6 + bike.price * 0.0025));
}

export function repairBike(save) {
  const cost = repairCost(save);
  save.money = Math.max(0, save.money - cost);
  save.bikeDamage = 0;
  return cost;
}

// Applies a finished race. Returns what happened, for the result screen.
export function applyResult(save, { trackId, place, bikeDamage = 0, busted = false, fine = 0, knockouts = 0 }) {
  const out = { prize: 0, fine: 0, repair: 0, wrecked: false, levelUp: false, champion: false, qualified: false };
  save.stats.races++;
  save.stats.knockouts += knockouts;
  save.bikeDamage = Math.min(100, Math.max(0, bikeDamage));
  if (busted) {
    out.fine = Math.min(save.money, fine);
    save.money -= out.fine;
    save.stats.busted++;
  } else {
    out.prize = prizeFor(place, save.level);
    save.money += out.prize;
    if (place === 1) save.stats.wins++;
    const r = (save.results[save.level] ||= {});
    if (place <= 3) out.qualified = true;
    if (!r[trackId] || place < r[trackId]) r[trackId] = place;
  }
  if (save.bikeDamage >= 100) {
    out.wrecked = true;
    out.repair = repairBike(save);
  }
  if (!busted && levelComplete(save)) {
    if (save.level < LEVEL_COUNT) {
      save.level++;
      out.levelUp = true;
    } else if (!save.champion) {
      save.champion = true;
      out.champion = true;
    }
  }
  return out;
}

// Trade-in: the current bike is worth half its price.
export function tradeIn(save) {
  return Math.round(bikeById(save.bikeId).price * 0.5);
}

export function buyBike(save, bikeId) {
  const bike = BIKES.find((b) => b.id === bikeId);
  if (!bike) return { ok: false, reason: 'Unbekanntes Motorrad' };
  if (bike.id === save.bikeId) return { ok: false, reason: 'Fährst du schon' };
  const cost = Math.max(0, bike.price - tradeIn(save));
  if (save.money < cost) return { ok: false, reason: 'Nicht genug Geld' };
  save.money -= cost;
  save.bikeId = bike.id;
  save.bikeDamage = 0;
  save.tune = { engine: 0, brakes: 0, tyres: 0 };   // tuning parts stay with the old bike
  save.paint = null;
  return { ok: true, cost };
}

// ---------- tuning ----------
export const TUNE_PARTS = {
  engine: { name: 'Motor', desc: '+4 % Topspeed, +5 % Beschleunigung je Stufe', costs: [900, 2200, 4800] },
  brakes: { name: 'Bremsen', desc: '+8 % Bremskraft je Stufe', costs: [500, 1200, 2600] },
  tyres: { name: 'Reifen', desc: '+4 % Grip je Stufe (Kurven, Regen, Schnee)', costs: [600, 1400, 3000] },
};
export const PAINTS = [null, 0xd8342c, 0x2a62c9, 0x2a9d48, 0xf2b705, 0x8b1fd1, 0x1b1b1f, 0xf2f2f2, 0xff6a13, 0x35c6d8];
export function tuneCost(save, part) {
  const lvl = (save.tune || {})[part] || 0;
  return TUNE_PARTS[part].costs[lvl] ?? null;
}
export function buyTune(save, part) {
  if (!TUNE_PARTS[part]) return { ok: false };
  save.tune ||= { engine: 0, brakes: 0, tyres: 0 };
  const cost = tuneCost(save, part);
  if (cost == null) return { ok: false, reason: 'Schon voll getunt' };
  if (save.money < cost) return { ok: false, reason: 'Nicht genug Geld' };
  save.money -= cost;
  save.tune[part]++;
  return { ok: true, cost };
}
export const PAINT_COST = 250;
export function setPaint(save, color) {
  if (save.paint === color) return { ok: false };
  if (save.money < PAINT_COST) return { ok: false, reason: 'Nicht genug Geld' };
  save.money -= PAINT_COST;
  save.paint = color;
  return { ok: true, cost: PAINT_COST };
}

// ---------- best times ----------
// LAYOUT: bumped whenever the track generator changes, so old records (and ghosts) on a
// different road are not compared with the new one
const LAYOUT = 2;
export const bestKey = (trackId, level) => `${trackId}:${level}:v${LAYOUT}`;
export function recordTime(save, trackId, level, time) {
  save.best ||= {};
  const k = bestKey(trackId, level);
  const prev = save.best[k];
  if (prev && prev <= time) return { record: false, prev };
  save.best[k] = Math.round(time * 100) / 100;
  return { record: true, prev: prev || null };
}

// ---------- rivals with a memory ----------
// grudge rises when you knock someone out and falls slowly when they get even.
export function rememberRace(save, { kos = [], koedBy = [], met = [] }) {
  save.rivals ||= {};
  const R = (n) => (save.rivals[n] ||= { grudge: 0, theirKOs: 0, yourKOs: 0, met: 0 });
  for (const n of met) R(n).met++;
  for (const n of kos) { const r = R(n); r.yourKOs++; r.grudge = Math.min(5, r.grudge + 1); }
  for (const n of koedBy) { const r = R(n); r.theirKOs++; r.grudge = Math.max(0, r.grudge - 0.5); }
  for (const n of Object.keys(save.rivals)) if (!kos.includes(n) && !koedBy.includes(n) && met.includes(n)) save.rivals[n].grudge = Math.max(0, save.rivals[n].grudge - 0.1);
}
export function nemesisOf(save) {
  let best = null;
  for (const [name, r] of Object.entries(save.rivals || {})) if (r.grudge >= 1 && (!best || r.grudge > best.grudge)) best = { name, ...r };
  return best;
}
