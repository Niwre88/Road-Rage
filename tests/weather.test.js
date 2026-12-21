import { describe, it, expect } from 'vitest';
import { pickWeather, WEATHERS, weatherOf } from '../src/game/weather.js';
import { Race } from '../src/game/race.js';
import { TRACKS } from '../src/core/data.js';
import { weatherTheme, themeOf } from '../src/render/themes.js';

describe('weather', () => {
  it('keeps an explicit choice and picks deterministically for random', () => {
    expect(pickWeather('rain', TRACKS[0], 5)).toBe('rain');
    const a = pickWeather('random', TRACKS[3], 1234, 2);
    expect(pickWeather('random', TRACKS[3], 1234, 2)).toBe(a);
    expect(WEATHERS[a]).toBeTruthy();
  });
  it('random weather is mostly clear but varies', () => {
    const seen = {};
    for (let i = 0; i < 400; i++) { const w = pickWeather('random', TRACKS[0], i, 3); seen[w] = (seen[w] || 0) + 1; }
    expect(Object.keys(seen).length).toBeGreaterThanOrEqual(4);
    expect(seen.clear).toBeGreaterThan(120);
  });
  it('rain lowers grip for every rider', () => {
    const r = new Race(TRACKS[0], { seed: 7, weather: 'rain', traffic: false });
    expect(r.weather).toBe('rain');
    for (const o of r.riders) expect(o.grip).toBeCloseTo(weatherOf('rain').grip);
    const c = new Race(TRACKS[0], { seed: 7, weather: 'clear', traffic: false });
    expect(c.player.grip).toBe(1);
  });
  it('wet riders take longer to brake', () => {
    const stopDist = (weather) => {
      const r = new Race(TRACKS[0], { seed: 3, weather, traffic: false, police: false });
      const p = r.player; p.speed = 40; p.state = 'ride';
      r.countdown = 0; r.riders = [p];
      const s0 = p.s;
      for (let i = 0; i < 600 && p.speed > 1; i++) r.step(1 / 60, { throttle: 0, brake: 1, steer: 0 });
      return p.s - s0;
    };
    expect(stopDist('rain')).toBeGreaterThan(stopDist('clear'));
  });
  it('night theme is dark with stars and street lights', () => {
    const t = weatherTheme(themeOf('meadow'), 'night');
    expect(t.night).toBe(true);
    expect(t.stars).toBe(1);
    expect(t.sun.intensity).toBeLessThan(1);
  });
});
