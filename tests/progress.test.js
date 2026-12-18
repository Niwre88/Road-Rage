import { describe, it, expect } from 'vitest';
import { BIKES, TRACKS, LEVEL_COUNT, trackLength, makeSegments } from '../src/core/data.js';
import { newSave, loadSave, writeSave, prizeFor, applyResult, levelComplete, buyBike, repairCost, repairBike } from '../src/game/progress.js';

const mem = (init = {}) => ({ d: { ...init }, getItem(k) { return k in this.d ? this.d[k] : null; }, setItem(k, v) { this.d[k] = String(v); } });

describe('data', () => {
  it('has 6 bikes, 5 tracks and 5 levels', () => {
    expect(BIKES.length).toBe(6);
    expect(TRACKS.length).toBe(5);
    expect(LEVEL_COUNT).toBe(5);
    expect(BIKES[0].price).toBe(0);
  });
  it('segments sum up to the level track length', () => {
    const segs = makeSegments(TRACKS[0], 2);
    expect(segs.reduce((a, s) => a + s.len, 0)).toBeCloseTo(trackLength(2), 0);
    expect(trackLength(5)).toBeGreaterThan(trackLength(1));
  });
});

describe('save', () => {
  it('falls back to a fresh save on corrupt JSON', () => {
    expect(loadSave(mem({ 'road-rage-save': '{oops' }))).toEqual(newSave());
  });
  it('falls back on missing storage or wrong shape', () => {
    expect(loadSave(null)).toEqual(newSave());
    expect(loadSave(mem({ 'road-rage-save': '{"money":"lots"}' }))).toEqual(newSave());
  });
  it('round-trips', () => {
    const st = mem(); const s = newSave(); s.money = 1234; writeSave(st, s);
    expect(loadSave(st).money).toBe(1234);
  });
});

describe('economy', () => {
  it('pays only places 1-3, more for better places and higher levels', () => {
    expect(prizeFor(1, 1)).toBeGreaterThan(prizeFor(2, 1));
    expect(prizeFor(2, 1)).toBeGreaterThan(prizeFor(3, 1));
    expect(prizeFor(3, 1)).toBeGreaterThan(0);
    expect(prizeFor(4, 1)).toBe(0);
    expect(prizeFor(1, 3)).toBeGreaterThan(prizeFor(1, 1));
  });
  it('advances level only when all 5 tracks have place <= 3', () => {
    const s = newSave();
    TRACKS.slice(0, 4).forEach((t) => applyResult(s, { trackId: t.id, place: 2, bikeDamage: 0 }));
    expect(levelComplete(s)).toBe(false);
    expect(s.level).toBe(1);
    applyResult(s, { trackId: TRACKS[4].id, place: 5, bikeDamage: 0 });
    expect(s.level).toBe(1);
    const r = applyResult(s, { trackId: TRACKS[4].id, place: 3, bikeDamage: 0 });
    expect(r.levelUp).toBe(true);
    expect(s.level).toBe(2);
  });
  it('busted subtracts the fine but never below 0, and pays no prize', () => {
    const s = newSave(); s.money = 300;
    const r = applyResult(s, { trackId: TRACKS[0].id, place: 1, bikeDamage: 0, busted: true, fine: 500 });
    expect(s.money).toBe(0);
    expect(r.prize).toBe(0);
    expect(s.results[1]?.[TRACKS[0].id]).toBeUndefined();
  });
  it('buying fails without money and succeeds with money', () => {
    const s = newSave(); s.money = 10;
    expect(buyBike(s, BIKES[3].id).ok).toBe(false);
    s.money = 999999;
    expect(buyBike(s, BIKES[3].id).ok).toBe(true);
    expect(s.bikeId).toBe(BIKES[3].id);
    expect(s.bikeDamage).toBe(0);
  });
  it('repair costs money proportional to damage', () => {
    const s = newSave(); s.bikeDamage = 50; s.money = 5000;
    const c = repairCost(s);
    expect(c).toBeGreaterThan(0);
    repairBike(s);
    expect(s.bikeDamage).toBe(0);
    expect(s.money).toBe(5000 - c);
  });
  it('a wrecked bike is repaired automatically at the player\'s cost', () => {
    const s = newSave(); s.money = 5000;
    const r = applyResult(s, { trackId: TRACKS[0].id, place: 8, bikeDamage: 100 });
    expect(r.wrecked).toBe(true);
    expect(s.bikeDamage).toBe(0);
    expect(s.money).toBeLessThan(5000);
  });
});
