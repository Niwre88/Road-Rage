import { describe, it, expect } from 'vitest';
import { Recorder, Replay } from '../src/game/replay.js';
import { Race } from '../src/game/race.js';
import { TRACKS } from '../src/core/data.js';
import { aiInput, makeBrain } from '../src/game/ai.js';

function runRace(seconds) {
  const race = new Race(TRACKS[0], { seed: 11, weather: 'clear' });
  race.player.ai = makeBrain({ skill: 0.85, aggression: 0.7 }, race.rng);
  const rec = new Recorder(race);
  race.countdown = 0;
  for (let i = 0; i < seconds * 60; i++) {
    race.step(1 / 60, aiInput(race.player, race, 1 / 60));
    rec.capture();
    race.drainEvents();
  }
  return { race, rec };
}

describe('replay', () => {
  it('records frames at ~20 Hz and builds clips', () => {
    const { rec } = runRace(12);
    expect(rec.frames.length).toBeGreaterThan(200);
    expect(rec.frames.length).toBeLessThan(260);
    const clips = rec.clips();
    expect(clips.length).toBeGreaterThan(0);
    for (const c of clips) expect(c.t1).toBeGreaterThan(c.t0);
  });
  it('replays recorded positions and restores the final state', () => {
    const { race, rec } = runRace(10);
    const endS = race.player.s;
    const f = rec.frames[60];
    const rp = new Replay(rec);
    rec.apply(f.t, rp.proxies);
    expect(race.riders[0].s).toBeCloseTo(f.riders[0][0], 3);
    for (let i = 0; i < 600 && rp.step(1 / 60); i++);
    rp.restore();
    expect(race.player.s).toBe(endS);
  });
  it('slows down around a knockout', () => {
    const { rec } = runRace(4);
    const t = rec.frames[40].t;
    rec.events.push({ t, type: 'ko', a: 1, b: 2, player: false });
    const rp = new Replay(rec);
    const c = rp.clip;
    expect(c.slow[0]).toBeLessThan(t);
    let minRate = 1;
    for (let i = 0; i < 400 && rp.step(1 / 60); i++) minRate = Math.min(minRate, rp.rate);
    expect(minRate).toBeLessThan(0.5);
  });
});
