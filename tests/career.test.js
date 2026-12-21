import { describe, it, expect } from 'vitest';
import { newSave, buyTune, tuneCost, setPaint, recordTime, rememberRace, nemesisOf, buyBike, levelComplete, applyResult } from '../src/game/progress.js';
import { Race } from '../src/game/race.js';
import { TRACKS, TRACKS_TO_ADVANCE } from '../src/core/data.js';

describe('tuning', () => {
  it('buys stages until max and charges money', () => {
    const s = newSave(); s.money = 100000;
    expect(tuneCost(s, 'engine')).toBe(900);
    for (let i = 0; i < 3; i++) expect(buyTune(s, 'engine').ok).toBe(true);
    expect(s.tune.engine).toBe(3);
    expect(buyTune(s, 'engine').ok).toBe(false);
    expect(s.money).toBe(100000 - 900 - 2200 - 4800);
  });
  it('a new bike resets tuning and paint', () => {
    const s = newSave(); s.money = 100000;
    buyTune(s, 'tyres'); setPaint(s, 0x2a62c9);
    buyBike(s, 'viper');
    expect(s.tune.tyres).toBe(0);
    expect(s.paint).toBe(null);
  });
  it('engine tuning makes the bike faster', () => {
    const run = (tune) => {
      const r = new Race(TRACKS[2], { seed: 4, weather: 'clear', traffic: false, police: false, tune });
      r.countdown = 0; r.riders = [r.player];
      for (let i = 0; i < 60 * 12; i++) r.step(1 / 60, { throttle: 1, brake: 0, steer: 0 });
      return r.player.s;
    };
    expect(run({ engine: 3, brakes: 0, tyres: 0 })).toBeGreaterThan(run(null));
  });
});

describe('best times and rivals', () => {
  it('keeps the fastest time per track and level', () => {
    const s = newSave();
    expect(recordTime(s, 'kueste', 1, 140.2).record).toBe(true);
    expect(recordTime(s, 'kueste', 1, 150).record).toBe(false);
    expect(recordTime(s, 'kueste', 1, 131.5)).toEqual({ record: true, prev: 140.2 });
    expect(recordTime(s, 'kueste', 2, 200).record).toBe(true);
  });
  it('a knocked-out rival becomes your nemesis and joins the next race', () => {
    const s = newSave();
    rememberRace(s, { kos: ['Tank', 'Tank'], koedBy: [], met: ['Tank', 'Mara'] });
    rememberRace(s, { kos: ['Tank'], koedBy: [], met: ['Tank'] });
    const nm = nemesisOf(s);
    expect(nm.name).toBe('Tank');
    const r = new Race(TRACKS[0], { seed: 99, nemesis: nm });
    const t = r.riders.find((o) => o.name === 'Tank');
    expect(t).toBeTruthy();
    expect(t.nemesis).toBe(true);
    expect(t.ai.grudge).toBeGreaterThan(0);
  });
  it('advancing needs the podium on enough tracks', () => {
    const s = newSave();
    TRACKS.slice(0, TRACKS_TO_ADVANCE - 1).forEach((t) => applyResult(s, { trackId: t.id, place: 1 }));
    expect(levelComplete(s)).toBe(false);
  });
});
