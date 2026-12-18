// Pure procedural image helpers (no DOM): tileable noise fields and normal maps.
import { mulberry32 } from '../core/rng.js';

// Tileable value noise: a field of size×size with `period` lattice cells per side.
export function valueField(size, period, seed) {
  const rng = mulberry32(seed);
  const lat = new Float32Array(period * period);
  for (let i = 0; i < lat.length; i++) lat[i] = rng();
  const out = new Float32Array(size * size);
  const step = period / size;
  for (let y = 0; y < size; y++) {
    const fy = y * step, yi = Math.floor(fy), ty = fy - yi;
    const v = ty * ty * (3 - 2 * ty);
    const y0 = (yi % period) * period, y1 = ((yi + 1) % period) * period;
    for (let x = 0; x < size; x++) {
      const fx = x * step, xi = Math.floor(fx), tx = fx - xi;
      const u = tx * tx * (3 - 2 * tx);
      const x0 = xi % period, x1 = (xi + 1) % period;
      const a = lat[y0 + x0], b = lat[y0 + x1], c = lat[y1 + x0], d = lat[y1 + x1];
      out[y * size + x] = a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
    }
  }
  return out;
}

// Tileable fbm in [0,1]. period = lattice cells of the lowest octave.
export function fbmField(size, period, octaves, seed, gain = 0.5) {
  const out = new Float32Array(size * size);
  let amp = 1, norm = 0, p = period;
  for (let o = 0; o < octaves && p <= size; o++) {
    const f = valueField(size, p, seed + o * 101);
    for (let i = 0; i < out.length; i++) out[i] += f[i] * amp;
    norm += amp; amp *= gain; p *= 2;
  }
  for (let i = 0; i < out.length; i++) out[i] /= norm;
  return out;
}

// Ridged / cellular-ish variant for cracks and rock veins.
export function ridgeField(size, period, octaves, seed) {
  const f = fbmField(size, period, octaves, seed);
  for (let i = 0; i < f.length; i++) f[i] = 1 - Math.abs(f[i] * 2 - 1);
  return f;
}

// Stretch values to cover [0,1].
export function normalize(f) {
  let lo = Infinity, hi = -Infinity;
  for (const v of f) { if (v < lo) lo = v; if (v > hi) hi = v; }
  const k = hi > lo ? 1 / (hi - lo) : 0;
  for (let i = 0; i < f.length; i++) f[i] = (f[i] - lo) * k;
  return f;
}

// Tangent-space normal map (RGBA bytes) from a tileable height field (width w, height h).
export function normalMapFromHeight(hgt, w, h = w, strength = 2) {
  const out = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < h; y++) {
    const ym = ((y - 1 + h) % h) * w, yp = ((y + 1) % h) * w, yc = y * w;
    for (let x = 0; x < w; x++) {
      const xm = (x - 1 + w) % w, xp = (x + 1) % w;
      const dx = (hgt[yc + xp] - hgt[yc + xm]) * strength;
      const dy = (hgt[yp + x] - hgt[ym + x]) * strength;
      const len = Math.hypot(dx, dy, 1);
      const i = (yc + x) * 4;
      out[i] = (-dx / len * 0.5 + 0.5) * 255;
      out[i + 1] = (dy / len * 0.5 + 0.5) * 255;
      out[i + 2] = (1 / len * 0.5 + 0.5) * 255;
      out[i + 3] = 255;
    }
  }
  return out;
}

// Small blur (box, wraps) – softens white noise into "grain".
export function blurField(f, size, r = 1) {
  const tmp = new Float32Array(f.length), out = new Float32Array(f.length);
  const n = r * 2 + 1;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    let s = 0;
    for (let k = -r; k <= r; k++) s += f[y * size + ((x + k + size) % size)];
    tmp[y * size + x] = s / n;
  }
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    let s = 0;
    for (let k = -r; k <= r; k++) s += tmp[((y + k + size) % size) * size + x];
    out[y * size + x] = s / n;
  }
  return out;
}

export function whiteField(size, seed) {
  const rng = mulberry32(seed);
  const f = new Float32Array(size * size);
  for (let i = 0; i < f.length; i++) f[i] = rng();
  return f;
}
