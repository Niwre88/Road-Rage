// Things next to the road that matter for gameplay (guard rails) and for orientation (curve signs).
import { mulberry32 } from '../core/rng.js';

const SHARP = 0.005;

export function planRoadside(track, { rails = 0.3, waterSide = 0 } = {}, seed = 1) {
  const rng = mulberry32(seed);
  const step = 4;
  const n = Math.floor(track.length / step);
  const on = { '-1': new Uint8Array(n + 1), '1': new Uint8Array(n + 1) };
  const signs = [];
  let lastSignS = -1e9;
  for (let i = 0; i <= n; i++) {
    const s = i * step;
    const k = track.sample(s).curve;
    if (Math.abs(k) > SHARP) {
      const outer = k > 0 ? -1 : 1;
      // extend a little before and after the curve
      for (let j = Math.max(0, i - 6); j <= Math.min(n, i + 6); j++) on[outer][j] = 1;
    }
    // look ahead for an upcoming curve and place warning signs
    const ahead = track.sample(s + 60).curve;
    if (Math.abs(ahead) > SHARP * 0.8 && Math.abs(k) < SHARP * 0.5 && s - lastSignS > 150 && s > 40) {
      const dir = ahead > 0 ? 1 : -1;
      signs.push({ s: s + 20, side: -dir, dir });
      signs.push({ s: s + 45, side: -dir, dir });
      lastSignS = s;
    }
  }
  // random extra stretches
  if (rails > 0) {
    let i = 10;
    while (i < n) {
      if (rng() < rails * 0.12) {
        const side = rng() < 0.5 ? -1 : 1;
        const len = 20 + Math.floor(rng() * 50);
        for (let j = i; j < Math.min(n, i + len); j++) on[side][j] = 1;
        i += len + 10;
      } else i += 10;
    }
  }
  if (waterSide) on[waterSide].fill(1, Math.ceil(30 / step));
  // keep the start grid open
  for (const side of ['-1', '1']) on[side].fill(0, 0, Math.ceil(40 / step));

  // compress into segments
  const segments = [];
  for (const side of [-1, 1]) {
    let start = -1;
    for (let i = 0; i <= n + 1; i++) {
      const v = i <= n ? on[side][i] : 0;
      if (v && start < 0) start = i;
      if (!v && start >= 0) { segments.push({ s0: start * step, s1: Math.min(track.length, i * step), side }); start = -1; }
    }
  }
  return { step, on, segments, signs };
}

export function railAt(plan, s, side) {
  const i = Math.round(s / plan.step);
  const arr = plan.on[side > 0 ? '1' : '-1'];
  return i >= 0 && i < arr.length && arr[i] === 1;
}
