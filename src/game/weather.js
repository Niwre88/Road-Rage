// Weather and time of day for a race. Pure data + a deterministic pick, so online players all get the same sky.
import { mulberry32 } from '../core/rng.js';

export const WEATHERS = {
  clear: { id: 'clear', name: 'Sonne', icon: '☀️', grip: 1 },
  rain: { id: 'rain', name: 'Regen', icon: '🌧️', grip: 0.8, wet: true },
  fog: { id: 'fog', name: 'Nebel', icon: '🌫️', grip: 0.95 },
  night: { id: 'night', name: 'Nacht', icon: '🌙', grip: 1, night: true },
  storm: { id: 'storm', name: 'Gewitter', icon: '⛈️', grip: 0.76, wet: true, night: true, lightning: true },
};
export const WEATHER_IDS = Object.keys(WEATHERS);
export const weatherOf = (id) => WEATHERS[id] || WEATHERS.clear;

// 'random' (or nothing) → a concrete weather that suits the track. Clear skies stay the most common.
export function pickWeather(choice, trackDef, seed = 1, level = 1) {
  if (choice && choice !== 'random' && WEATHERS[choice]) return choice;
  const rng = mulberry32(((seed | 0) ^ 0x77e4a1) >>> 0);
  const theme = trackDef?.theme;
  const w = { clear: 52, rain: 14, fog: 9, night: 17, storm: 4 + Math.min(6, level) };
  if (theme === 'forest') { w.fog += 18; w.rain += 6; }
  if (theme === 'desert') { w.rain = 3; w.storm = 2; w.fog = 2; w.night += 8; }
  if (theme === 'dusk') { w.night += 14; }
  if (theme === 'coast') { w.fog += 6; w.rain += 4; }
  if (theme === 'snow') { w.fog += 10; w.rain = 0; w.storm = 0; w.night += 4; }
  if (theme === 'city') { w.night += 20; w.rain += 6; }
  let total = 0;
  for (const k in w) total += w[k];
  let x = rng() * total;
  for (const k in w) { x -= w[k]; if (x < 0) return k; }
  return 'clear';
}
