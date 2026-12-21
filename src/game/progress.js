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
    champion: false,
    stats: { races: 0, wins: 0, knockouts: 0, busted: 0 },
    settings: { sound: true, music: true, view: 'chase', quality: 'auto', touchLayout: 'buttons', autoGas: true },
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
    return { ...base, ...s, stats: { ...base.stats, ...s.stats }, settings: { ...base.settings, ...s.settings } };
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
  return { ok: true, cost };
}
