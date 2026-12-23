// Procedural canvas textures (no image files needed).
import * as THREE from 'three';
import { mulberry32 } from '../core/rng.js';
import { fbmField, ridgeField, normalMapFromHeight, blurField, whiteField } from './proc.js';

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return [c, c.getContext('2d')];
}

function finish(c, renderer, { repeat = true, srgb = true } = {}) {
  const t = new THREE.CanvasTexture(c);
  if (repeat) { t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.RepeatWrapping; }
  t.anisotropy = renderer ? Math.min(8, renderer.capabilities.getMaxAnisotropy()) : 4;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  return t;
}

function speckle(ctx, w, h, n, rng, colors, sizeMax = 2) {
  for (let i = 0; i < n; i++) {
    ctx.fillStyle = colors[Math.floor(rng() * colors.length)];
    const s = 0.5 + rng() * sizeMax;
    ctx.fillRect(rng() * w, rng() * h, s, s);
  }
}

const cache = new Map();
const cached = (key, fn) => { if (!cache.has(key)) { const v = fn(); markShared(v); cache.set(key, v); } return cache.get(key); };
function markShared(v) {
  if (v && v.isTexture) v.userData.shared = true;
  else if (v && typeof v === 'object') Object.values(v).forEach((t) => t && t.isTexture && (t.userData.shared = true));
}
function dataCanvas(w, h, fill) {
  const [c, ctx] = canvas(w, h);
  const img = ctx.createImageData(w, h);
  fill(img.data);
  ctx.putImageData(img, 0, 0);
  return [c, ctx];
}
const hex = (c) => { const v = typeof c === 'number' ? c : parseInt(String(c).slice(1), 16); return [(v >> 16) & 255, (v >> 8) & 255, v & 255]; };
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const sstep = (a, b, t) => { const x = clamp01((t - a) / (b - a)); return x * x * (3 - 2 * x); };

// Road surface: 15 m wide (u 0..1), 12 m long per repeat (v). Returns { map, normalMap, roughnessMap }.
// Lanes: oncoming 2 | yellow double centre | 2 same direction. White edge lines, dashed lane lines.
// centre: 'yellow' (double yellow) or 'white' (European double solid white).
export function asphaltTexture(renderer, halfWidth = 7.5, S = 1024, centre = 'yellow') {
  return cached('asphalt' + halfWidth + ':' + S + centre, () => {
    const grain = blurField(whiteField(S, 11), S, 1);
    const fine = whiteField(S, 12);
    const macro = fbmField(S, 4, 6, 13);
    const patch = fbmField(S, 2, 4, 14);
    const crack = ridgeField(S, 6, 5, 15);
    const wear = fbmField(S, 16, 4, 16);
    const W = halfWidth * 2, pxPerM = S / W, pyPerM = S / 12;
    const height = new Float32Array(S * S);
    const rough = new Float32Array(S * S);
    // paint coverage (0..1) and colour at a pixel
    const lineCov = (lat, c, w) => clamp01((w / 2 - Math.abs(lat - c)) * pxPerM + 0.5);
    const [c1] = dataCanvas(S, S, (d) => {
      for (let y = 0; y < S; y++) {
        const along = y / pyPerM;
        for (let x = 0; x < S; x++) {
          const i = y * S + x;
          const lat = x / pxPerM - halfWidth;
          // lane wheel tracks: polished lighter, centre oil streak darker
          const lanePos = ((lat + 7.5) % 3.75 + 3.75) % 3.75 - 1.875;
          const track = Math.exp(-((Math.abs(lanePos) - 0.62) ** 2) / 0.05);
          const oil = Math.exp(-(lanePos ** 2) / 0.04) * 0.6;
          const stone = fine[i] > 0.992 ? 1 : 0;
          let v = 0.30 + (grain[i] - 0.5) * 0.30 + (macro[i] - 0.5) * 0.09 + track * 0.035 - oil * 0.035 + stone * 0.16;
          // darker repaired patches
          const pt = sstep(0.68, 0.72, patch[i]);
          v = v * (1 - pt * 0.28);
          // cracks
          const ck = crack[i] > 0.975 && macro[i] > 0.58 && pt < 0.5 ? (crack[i] - 0.975) / 0.025 : 0;
          v -= ck * 0.09;
          let r = v, g = v, b = v * 1.035;
          // markings
          let paint = 0, yellow = 0;
          const edge = halfWidth - 0.32;
          paint = Math.max(lineCov(lat, -edge, 0.15), lineCov(lat, edge, 0.15));
          const yl = Math.max(lineCov(lat, -0.13, 0.11), lineCov(lat, 0.13, 0.11));
          const dashOn = along % 12 > 1.2 && along % 12 < 4.2 ? 1 : 0;
          paint = Math.max(paint, Math.max(lineCov(lat, -halfWidth / 2, 0.13), lineCov(lat, halfWidth / 2, 0.13)) * dashOn);
          if (centre === 'white') paint = Math.max(paint, yl); else yellow = yl;
          const worn = sstep(0.25, 0.55, wear[i] * 0.7 + grain[i] * 0.5) * (0.75 + 0.25 * macro[i]);
          paint *= worn; yellow *= worn;
          r = r * (1 - paint) + 0.86 * paint; g = g * (1 - paint) + 0.86 * paint; b = b * (1 - paint) + 0.84 * paint;
          r = r * (1 - yellow) + 0.88 * yellow; g = g * (1 - yellow) + 0.66 * yellow; b = b * (1 - yellow) + 0.12 * yellow;
          const k = i * 4;
          d[k] = r * 255; d[k + 1] = g * 255; d[k + 2] = b * 255; d[k + 3] = 255;
          height[i] = grain[i] * 0.9 + stone * 0.8 - ck * 1.5 + Math.max(paint, yellow) * 0.6 - pt * 0.2;
          rough[i] = 0.93 - track * 0.12 - Math.max(paint, yellow) * 0.25 - pt * 0.04 + (fine[i] - 0.5) * 0.06;
        }
      }
    });
    const map = finish(c1, renderer);
    const nrm = normalMapFromHeight(height, S, S, 1.6);
    const [c2] = dataCanvas(S, S, (d) => d.set(nrm));
    const normalMap = finish(c2, renderer, { srgb: false });
    const [c3] = dataCanvas(S, S, (d) => { for (let i = 0; i < S * S; i++) { const v = clamp01(rough[i]) * 255; d[i * 4] = v; d[i * 4 + 1] = v; d[i * 4 + 2] = v; d[i * 4 + 3] = 255; } });
    const roughnessMap = finish(c3, renderer, { srgb: false });
    return { map, normalMap, roughnessMap };
  });
}

// Generic tileable ground material (albedo + normal) from a palette and a recipe.
function groundSet(renderer, key, S, recipe) {
  return cached(key, () => {
    const height = new Float32Array(S * S);
    const [c1] = dataCanvas(S, S, (d) => recipe(d, height));
    const nrm = normalMapFromHeight(height, S, S, recipe.strength || 2.5);
    const [c2] = dataCanvas(S, S, (d) => d.set(nrm));
    return { map: finish(c1, renderer), normalMap: finish(c2, renderer, { srgb: false }) };
  });
}

// Grass (or sand for desert themes); 4 m per repeat.
export function grassTexture(renderer, theme) {
  const sandy = !!theme.mesas;
  const S = 512;
  const pal = theme.grass.map(hex);
  return groundSet(renderer, 'grass' + theme.grass.join(), S, (d, h) => {
    const clump = fbmField(S, 16, 4, 21);
    const blades = blurField(whiteField(S, 22), S, 1);
    const fine = whiteField(S, 23);
    const big = fbmField(S, 4, 4, 24);
    const dry = fbmField(S, 8, 3, 25);
    for (let i = 0; i < S * S; i++) {
      let r, g, b, hh;
      if (sandy) {
        const y = Math.floor(i / S), x = i % S;
        const rip = Math.sin((y + big[i] * 60) * 0.25) * 0.5 + 0.5;
        const t = big[i] * 0.6 + fine[i] * 0.4;
        const c0 = pal[0], c1 = pal[1];
        const m = clamp01(t);
        r = c0[0] + (c1[0] - c0[0]) * m; g = c0[1] + (c1[1] - c0[1]) * m; b = c0[2] + (c1[2] - c0[2]) * m;
        const sh = 0.88 + rip * 0.08 + (fine[i] - 0.5) * 0.12 + (fine[i] > 0.985 ? -0.25 : 0);
        r *= sh; g *= sh; b *= sh;
        hh = rip * 0.5 + fine[i] * 0.4;
      } else {
        const t = clamp01(clump[i] * 1.3 - 0.15);
        const a = pal[2], bb = pal[0], c = pal[1];
        const m = t < 0.5 ? t * 2 : (t - 0.5) * 2;
        const from = t < 0.5 ? a : bb, to = t < 0.5 ? bb : c;
        r = from[0] + (to[0] - from[0]) * m; g = from[1] + (to[1] - from[1]) * m; b = from[2] + (to[2] - from[2]) * m;
        // individual blades: bright tips, dark gaps between clumps
        const bl = blades[i];
        const sh = 0.62 + bl * 0.75 + (fine[i] - 0.5) * 0.25;
        r *= sh; g *= sh; b *= sh;
        // dry yellowish patches
        const dr = sstep(0.62, 0.8, dry[i]) * 0.45;
        r += (200 - r) * dr * 0.5; g += (180 - g) * dr * 0.35; b += (90 - b) * dr * 0.3;
        // soil showing through
        const soil = sstep(0.32, 0.22, clump[i] + (bl - 0.5) * 0.25) * 0.8;
        r += (82 - r) * soil; g += (66 - g) * soil; b += (44 - b) * soil;
        hh = bl * 0.8 + clump[i] * 0.6 - soil * 0.4;
      }
      d[i * 4] = r; d[i * 4 + 1] = g; d[i * 4 + 2] = b; d[i * 4 + 3] = 255;
      h[i] = hh;
    }
  });
}

// Dry dirt / gravel path, 3 m per repeat.
export function dirtTexture(renderer, theme) {
  const S = 512;
  const base = hex(theme.verge);
  return groundSet(renderer, 'dirt' + theme.verge, S, (d, h) => {
    const n = fbmField(S, 8, 5, 31);
    const pebbles = blurField(whiteField(S, 32), S, 2);
    const fine = whiteField(S, 33);
    for (let i = 0; i < S * S; i++) {
      const peb = sstep(0.56, 0.6, pebbles[i]);
      const sh = 0.7 + n[i] * 0.45 + (fine[i] - 0.5) * 0.18 + peb * 0.22;
      d[i * 4] = base[0] * sh; d[i * 4 + 1] = base[1] * sh; d[i * 4 + 2] = base[2] * sh * 0.97; d[i * 4 + 3] = 255;
      h[i] = n[i] * 0.6 + peb * 0.9 + fine[i] * 0.15;
    }
  });
}

// Rock face, 6 m per repeat.
export function rockTexture(renderer, theme) {
  const S = 512;
  const base = theme.mesas ? [168, 96, 62] : theme.id === 'coast' ? [150, 140, 125] : [128, 124, 116];
  return groundSet(renderer, 'rock' + base.join(), S, (d, h) => {
    const n = fbmField(S, 4, 6, 41);
    const ridge = ridgeField(S, 8, 5, 42);
    const fine = whiteField(S, 43);
    const strata = fbmField(S, 2, 3, 44);
    for (let i = 0; i < S * S; i++) {
      const y = Math.floor(i / S);
      const band = theme.mesas ? Math.sin(y * 0.09 + strata[i] * 8) * 0.12 : 0;
      const crack = ridge[i] > 0.93 ? (ridge[i] - 0.93) * 6 : 0;
      const sh = 0.55 + n[i] * 0.6 + band + (fine[i] - 0.5) * 0.14 - crack;
      d[i * 4] = base[0] * sh; d[i * 4 + 1] = base[1] * sh; d[i * 4 + 2] = base[2] * sh; d[i * 4 + 3] = 255;
      h[i] = n[i] * 1.2 + ridge[i] * 0.5 - crack * 2 + fine[i] * 0.1;
    }
  });
}

export function gravelTexture(renderer, theme) { return dirtTexture(renderer, theme); }

// Bark: vertical streaks. 1 repeat ≈ 1 m around, 2 m tall.
export function barkTexture(renderer, kind = 'oak') {
  const pal = kind === 'palm' ? [138, 112, 82] : kind === 'pine' ? [96, 66, 48] : kind === 'birch' ? [210, 205, 195] : [92, 74, 58];
  return groundSet(renderer, 'bark' + kind, 256, (d, h) => {
    const S = 256;
    const n = fbmField(S, 8, 5, 51);
    const fine = whiteField(S, 52);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const i = y * S + x;
      // stretch vertically by sampling a compressed row
      const j = ((Math.floor(y / 8) * 8) % S) * S + x;
      const streak = n[j] * 0.7 + n[i] * 0.3;
      const ring = kind === 'palm' ? (Math.sin(y * 0.4) * 0.5 + 0.5) * 0.25 : 0;
      const sh = 0.55 + streak * 0.7 + (fine[i] - 0.5) * 0.15 - ring;
      d[i * 4] = pal[0] * sh; d[i * 4 + 1] = pal[1] * sh; d[i * 4 + 2] = pal[2] * sh; d[i * 4 + 3] = 255;
      h[i] = streak - ring;
    }
  });
}

// Foliage cards with alpha (leaf clusters, needle sprays, palm fronds, grass blades). Neutral-bright colours, tinted per tree.
export function foliageTexture(renderer, kind = 'broad') {
  return cached('foliage' + kind, () => {
    const S = kind === 'grass' ? 256 : 512;  // grass: 256×128
    const [c, ctx] = canvas(S, kind === 'grass' ? 128 : S);
    const rng = mulberry32(61 + kind.length);
    const H = c.height;
    const leafCol = (l) => `hsl(${95 + rng() * 25}, ${45 + rng() * 25}%, ${l}%)`;
    if (kind === 'broad' || kind === 'dry') {
      const dry = kind === 'dry';
      // dense dark core so crowns read as solid masses, ragged leafy rim
      const core = ctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S * 0.3);
      core.addColorStop(0, dry ? 'rgba(70,64,40,1)' : 'rgba(22,40,14,1)'); core.addColorStop(0.8, dry ? 'rgba(70,64,40,0.8)' : 'rgba(22,40,14,0.85)'); core.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = core; ctx.fillRect(0, 0, S, S);
      ctx.strokeStyle = '#3a2c1e'; ctx.lineWidth = 3;
      for (let k = 0; k < 6; k++) {
        ctx.beginPath(); ctx.moveTo(S / 2, S * 0.92);
        const a = -Math.PI / 2 + (rng() - 0.5) * 2.4;
        ctx.quadraticCurveTo(S / 2 + Math.cos(a) * S * 0.15, S * 0.7, S / 2 + Math.cos(a) * S * 0.38, S / 2 + Math.sin(a) * S * 0.38);
        ctx.stroke();
      }
      const n = dry ? 2200 : 3200;
      // a few sub-clusters → irregular outline
      const subs = Array.from({ length: 7 }, (_, k) => { const a = (k / 7) * Math.PI * 2 + rng(); const d = k === 0 ? 0 : S * (0.16 + rng() * 0.1); return [S / 2 + Math.cos(a) * d, S / 2 + Math.sin(a) * d, S * (0.13 + rng() * 0.08)]; });
      for (let k = 0; k < n; k++) {
        const [sx, sy, sr] = subs[k % subs.length];
        const r = Math.pow(rng(), 0.6) * sr, a = rng() * Math.PI * 2;
        const x = sx + Math.cos(a) * r, y = sy + Math.sin(a) * r;
        if (Math.hypot(x - S / 2, y - S / 2) > S * 0.48) continue;
        const edge = Math.hypot(x - S / 2, y - S / 2) / (S * 0.47);
        const light = (dry ? 26 : 13) + (1 - y / S) * 16 + rng() * 12 + edge * 7;
        ctx.save(); ctx.translate(x, y); ctx.rotate(rng() * Math.PI * 2);
        const L = (dry ? 5 : 7) + rng() * 6;
        ctx.fillStyle = dry ? `hsl(${50 + rng() * 25}, ${22 + rng() * 15}%, ${light}%)` : `hsl(${88 + rng() * 26}, ${38 + rng() * 22}%, ${light}%)`;
        ctx.beginPath(); ctx.ellipse(0, 0, L, L * 0.48, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    } else if (kind === 'needle') {
      // a dense spray: several twigs, each a dark tapered mass covered in needles
      for (let br = 0; br < 6; br++) {
        const y0 = S * (0.14 + br * 0.14), x0 = S * 0.04, x1 = S * (0.96 - Math.abs(br - 2.5) * 0.07);
        const yAt = (t) => y0 + 22 * t * t - 34 * t * (1 - t);
        ctx.fillStyle = 'rgba(14,30,14,0.95)';
        ctx.beginPath(); ctx.moveTo(x0, yAt(0) - 4);
        for (let t = 0; t <= 1.001; t += 0.1) ctx.lineTo(x0 + (x1 - x0) * t, yAt(t) - 26 * (1 - t * 0.7));
        for (let t = 1; t >= -0.001; t -= 0.1) ctx.lineTo(x0 + (x1 - x0) * t, yAt(t) + 26 * (1 - t * 0.7));
        ctx.fill();
        for (let k = 0; k < 700; k++) {
          const t = rng();
          const x = x0 + (x1 - x0) * t, y = yAt(t);
          const a = (rng() < 0.5 ? -1 : 1) * (0.6 + rng() * 0.8);
          const L = (16 + rng() * 22) * (1 - t * 0.5);
          ctx.strokeStyle = `hsl(${105 + rng() * 30}, ${32 + rng() * 22}%, ${12 + rng() * 18 + (1 - br / 6) * 8}%)`;
          ctx.lineWidth = 2.5 + rng() * 1.5;
          ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + L * 0.55, y + Math.sin(a) * L); ctx.stroke();
        }
      }
    } else if (kind === 'palm') {
      ctx.strokeStyle = '#6a6a3a'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(S * 0.02, S / 2); ctx.quadraticCurveTo(S / 2, S * 0.42, S * 0.98, S * 0.55); ctx.stroke();
      // leaflets: tapered blades (filled, widest near the rachis), dense enough to read as a frond, sky between the tips
      for (let k = 0; k < 74; k++) {
        const t = k / 74;
        const x = S * 0.04 + t * S * 0.92, y = S / 2 - Math.sin(t * Math.PI) * S * 0.06 + t * S * 0.05;
        const L = S * 0.45 * Math.sin(Math.min(1, t * 1.3 + 0.12) * Math.PI) + 12;
        for (const sd of [-1, 1]) {
          if (rng() < 0.06) continue;   // a torn-off leaflet here and there
          const l = 24 + rng() * 16;
          const ex = x + L * (0.5 + rng() * 0.12), ey = y + sd * L * (0.86 + rng() * 0.1);
          const cx = x + L * 0.3, cy = y + sd * L * 0.42;
          const wb = 4.5 + rng() * 2.5;
          const g = ctx.createLinearGradient(x, y, ex, ey);
          g.addColorStop(0, `hsl(${78 + rng() * 18}, ${46 + rng() * 14}%, ${l - 6}%)`);
          g.addColorStop(1, `hsl(${70 + rng() * 22}, ${44 + rng() * 16}%, ${l + 8}%)`);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.moveTo(x - wb * 0.6, y); ctx.quadraticCurveTo(cx - wb * 0.5, cy, ex, ey);
          ctx.quadraticCurveTo(cx + wb * 0.9, cy + sd * -wb * 0.3, x + wb * 0.6, y); ctx.closePath(); ctx.fill();
        }
      }
      ctx.strokeStyle = '#7a7444'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(S * 0.02, S / 2); ctx.quadraticCurveTo(S / 2, S * 0.42, S * 0.98, S * 0.55); ctx.stroke();
    } else if (kind === 'grass') {
      // a tuft, not a hedge: blades root near the middle, are tallest there and fan outwards,
      // so the quad's outline never shows as a rectangle
      for (let k = 0; k < 150; k++) {
        const r = (rng() + rng() + rng()) / 3 - 0.5;            // -0.5..0.5, centre-weighted
        const x = S / 2 + r * (S - 40);
        const dome = Math.cos(r * Math.PI) ** 0.7;
        const hgt = H * (0.18 + dome * (0.45 + rng() * 0.36));
        const lean = r * 120 + (rng() - 0.5) * 36;
        const g = ctx.createLinearGradient(0, H, 0, H - hgt);
        const l = 24 + rng() * 18;
        g.addColorStop(0, `hsl(${80 + rng() * 15}, 38%, ${l * 0.7}%)`);
        g.addColorStop(1, `hsl(${66 + rng() * 26}, ${40 + rng() * 22}%, ${l + 14}%)`);
        ctx.fillStyle = g;
        const w0 = 1.5 + rng() * 2.2;
        ctx.beginPath(); ctx.moveTo(x - w0, H); ctx.quadraticCurveTo(x + lean * 0.3, H - hgt * 0.6, x + lean, H - hgt); ctx.quadraticCurveTo(x + lean * 0.3 + w0 * 0.3, H - hgt * 0.6, x + w0, H); ctx.fill();
      }
    }
    const t = finish(c, renderer, { repeat: false });
    t.premultiplyAlpha = false;
    t.mipmaps = coverageMips(c, 0.4);
    t.generateMipmaps = false;
    return t;
  });
}

// Mip chain that keeps the alpha-tested coverage of every level equal to the full-size image
// (otherwise thin blades/leaves either vanish or turn into solid squares in the distance).
function coverageMips(c, threshold) {
  const thr = threshold * 255;
  const coverage = (d, scale) => { let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] * scale > thr) n++; return n / (d.length / 4); };
  const cov0 = coverage(c.getContext('2d').getImageData(0, 0, c.width, c.height).data, 1);
  const levels = [c];
  let raw = c, w = c.width, h = c.height;
  while (w > 1 || h > 1) {
    w = Math.max(1, w >> 1); h = Math.max(1, h >> 1);
    const [rc, rctx] = canvas(w, h);
    rctx.drawImage(raw, 0, 0, w, h);
    const img = rctx.getImageData(0, 0, w, h);
    let lo = 0.25, hi = 6;
    for (let k = 0; k < 14; k++) { const mid = (lo + hi) / 2; if (coverage(img.data, mid) < cov0) lo = mid; else hi = mid; }
    const [oc, octx] = canvas(w, h);
    const d = img.data;
    const out = octx.createImageData(w, h);
    for (let i = 0; i < d.length; i += 4) { out.data[i] = d[i]; out.data[i + 1] = d[i + 1]; out.data[i + 2] = d[i + 2]; out.data[i + 3] = Math.min(255, d[i + 3] * hi); }
    octx.putImageData(out, 0, 0);
    levels.push(oc);
    raw = rc;
  }
  return levels;
}

// House walls: plaster with windows and a door; repeat 2 across the front.
// House walls, 512 x 192 px at 32 px/m: front (x 0..256 = 8 m, with the door), side (x 256..448 = 6 m,
// windows only) and a plain plaster patch for the gables (x 448..512). Bottom 16 px are below ground.
// variant 0 = plaster with shutters, 1 = half-timbered (dark beams on the upper floor).
// `lit` = matching emissive map for the night (all windows warm, lamp over the door).
const HOUSE_WIN = {
  front: [[28, 102, 46, 42], [182, 102, 46, 42], [28, 23, 46, 38], [105, 23, 46, 38], [182, 23, 46, 38]],
  side: [[288, 102, 46, 42], [370, 102, 46, 42], [288, 23, 46, 38], [370, 23, 46, 38]],
  door: [110, 109, 36, 67],
};
export function houseWallTexture(renderer, variant = 0, lit = false) {
  return cached('housewall' + variant + (lit ? '-lit' : ''), () => {
    const W = 512, H = 192;
    const wins = [...HOUSE_WIN.front, ...HOUSE_WIN.side];
    const [d0, dx, dy, dw] = [0, ...HOUSE_WIN.door];
    if (lit) {
      const [c, ctx] = canvas(W, H);
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
      wins.forEach(([x, y, w, h], k) => {
        const g = ctx.createRadialGradient(x + w / 2, y + h * 0.6, 3, x + w / 2, y + h / 2, w * 0.8);
        g.addColorStop(0, k % 3 ? '#ffe2a0' : '#fff0c8'); g.addColorStop(1, k % 2 ? '#c8701e' : '#d08a3a');
        ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
        ctx.fillStyle = 'rgba(120,40,10,0.55)'; ctx.fillRect(x, y, w * 0.2, h); ctx.fillRect(x + w * 0.8, y, w * 0.2, h);
        ctx.fillStyle = '#000'; ctx.fillRect(x + w / 2 - 1.5, y, 3, h); ctx.fillRect(x, y + h * 0.4, w, 3);
      });
      const lamp = ctx.createRadialGradient(dx + dw / 2, dy - 8, 1, dx + dw / 2, dy - 8, 22);
      lamp.addColorStop(0, '#fff4d0'); lamp.addColorStop(0.3, 'rgba(255,200,120,0.6)'); lamp.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = lamp; ctx.fillRect(dx - 10, dy - 30, dw + 20, 44);
      return finish(c, renderer);
    }
    const n = fbmField(256, 8, 4, 71 + variant);
    const [c, ctx] = dataCanvas(W, H, (d) => {
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const i = y * W + x, v = 228 + (n[(y % 256) * 256 + (x % 256)] - 0.5) * 30;
        d[i * 4] = v; d[i * 4 + 1] = v * 0.97; d[i * 4 + 2] = v * 0.92; d[i * 4 + 3] = 255;
      }
    });
    // plinth (stone base) and a darker drip line under the eaves
    ctx.fillStyle = 'rgba(90,85,78,0.55)'; ctx.fillRect(0, 160, 448, 32);
    ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(0, 0, 448, 6);
    if (variant === 1) {
      // half-timbering: posts, rails and braces in dark oak on the upper floor, a sill beam between floors
      ctx.fillStyle = '#4a3020';
      ctx.fillRect(0, 84, 448, 7); ctx.fillRect(0, 0, 448, 5);
      for (const x of [0, 18, 82, 97, 159, 174, 238, 256, 278, 340, 362, 424, 441]) ctx.fillRect(x, 0, 7, 88);
      ctx.fillRect(0, 64, 448, 5);
      ctx.lineWidth = 6; ctx.strokeStyle = '#4a3020';
      for (const [x0, x1] of [[22, 80], [100, 156], [178, 236], [282, 338], [366, 422]]) { ctx.beginPath(); ctx.moveTo(x0, 84); ctx.lineTo(x0 + (x1 - x0) * 0.5, 64); ctx.lineTo(x1, 84); ctx.stroke(); }
    }
    for (const [x, y, w, h] of wins) {
      ctx.fillStyle = '#ece7dc'; ctx.fillRect(x - 4, y - 4, w + 8, h + 8);
      const g = ctx.createLinearGradient(x, y, x + w, y + h);
      g.addColorStop(0, '#6a7e92'); g.addColorStop(0.5, '#1f2a36'); g.addColorStop(1, '#3a4a5c');
      ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
      ctx.fillStyle = '#f4f1ea'; ctx.fillRect(x + w / 2 - 1.5, y, 3, h); ctx.fillRect(x, y + h * 0.4, w, 3);
      ctx.fillStyle = 'rgba(230,225,215,1)'; ctx.fillRect(x - 6, y + h + 3, w + 12, 4);                 // sill
      if (variant === 0) {
        // shutters with slats
        for (const sx of [x - 17, x + w + 5]) {
          ctx.fillStyle = '#3f5a3a'; ctx.fillRect(sx, y - 2, 12, h + 4);
          ctx.fillStyle = 'rgba(0,0,0,0.25)'; for (let k = 0; k < h; k += 5) ctx.fillRect(sx + 1, y + k, 10, 1.5);
        }
      }
      if ((x * 7 + y) % 3 === 0) { ctx.fillStyle = 'rgba(240,235,225,0.75)'; ctx.fillRect(x + 2, y + 2, w * 0.3, h - 4); }   // net curtain
    }
    // front door with a little canopy and a step
    ctx.fillStyle = '#e8e2d6'; ctx.fillRect(dx - 5, dy - 5, dw + 10, 72);
    const dg = ctx.createLinearGradient(dx, 0, dx + dw, 0); dg.addColorStop(0, '#5a3a24'); dg.addColorStop(1, '#3e2716');
    ctx.fillStyle = dg; ctx.fillRect(dx, dy, dw, 67);
    ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(dx + 5, dy + 6, dw - 10, 24); ctx.fillRect(dx + 5, dy + 36, dw - 10, 24);
    ctx.fillStyle = '#8fb0c8'; ctx.fillRect(dx + 10, dy + 9, dw - 20, 14);
    ctx.fillStyle = '#d4b060'; ctx.fillRect(dx + dw - 8, dy + 36, 3, 5);
    ctx.fillStyle = '#6e6a64'; ctx.fillRect(dx - 8, 174, dw + 16, 5);
    ctx.fillStyle = '#5a5650'; ctx.fillRect(dx - 10, dy - 10, dw + 20, 5);
    void d0;
    return finish(c, renderer);
  });
}

// Rough-cast plaster for the house walls (tinted per house).
export function plasterTexture(renderer) {
  return groundSet(renderer, 'putz', 256, (d, h) => {
    const n = fbmField(256, 6, 5, 91), f = whiteField(256, 92);
    for (let i = 0; i < 256 * 256; i++) { h[i] = n[i] * 0.5 + f[i] * 0.12; const v = 226 + (n[i] - 0.5) * 38 + (f[i] - 0.5) * 12; d[i * 4] = v; d[i * 4 + 1] = v * 0.985; d[i * 4 + 2] = v * 0.96; d[i * 4 + 3] = 255; }
  });
}
export function roofTexture(renderer) {
  return cached('roof', () => {
    const S = 256;
    const n = fbmField(S, 8, 3, 81);
    const [c] = dataCanvas(S, S, (d) => {
      for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
        const i = y * S + x;
        const row = Math.floor(y / 16), off = row % 2 ? 12 : 0;
        const tx = (x + off) % 24, ty = y % 16;
        const edge = (tx < 2 ? 0.55 : 1) * (ty > 13 ? 0.5 : 1 - ty * 0.012);
        const v = (0.75 + n[i] * 0.4) * edge;
        d[i * 4] = 255 * v; d[i * 4 + 1] = 255 * v; d[i * 4 + 2] = 255 * v; d[i * 4 + 3] = 255;
      }
    });
    return finish(c, renderer);
  });
}

export function waterNormalTexture(renderer) {
  return cached('water', () => {
    const S = 256;
    const h = fbmField(S, 8, 5, 91);
    const h2 = fbmField(S, 16, 3, 92);
    for (let i = 0; i < h.length; i++) h[i] = h[i] * 0.7 + h2[i] * 0.3;
    const nrm = normalMapFromHeight(h, S, S, 6);
    const [c] = dataCanvas(S, S, (d) => d.set(nrm));
    return finish(c, renderer, { srgb: false });
  });
}

// Sidewalk: grey concrete slabs (40 x 40 cm) with dark joints, per-slab tone, a few stains. 512 px = 2 m.
export function pavingTexture(renderer) {
  return cached('paving', () => {
    const S = 512, N = 5, cell = S / N;
    const rng = mulberry32(4242);
    const [c, ctx] = canvas(S, S);
    ctx.fillStyle = '#5c5c58';
    ctx.fillRect(0, 0, S, S);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const v = 128 + Math.floor(rng() * 24), wr = Math.floor(rng() * 6) - 2;
      ctx.fillStyle = `rgb(${v + wr},${v},${v - 4 - wr})`;
      ctx.fillRect(x * cell + 2, y * cell + 2, cell - 4, cell - 4);
      // worn edge highlight + slight shading towards one corner
      const g = ctx.createLinearGradient(x * cell, y * cell, (x + 1) * cell, (y + 1) * cell);
      g.addColorStop(0, 'rgba(255,255,255,0.06)'); g.addColorStop(1, 'rgba(0,0,0,0.08)');
      ctx.fillStyle = g;
      ctx.fillRect(x * cell + 2, y * cell + 2, cell - 4, cell - 4);
    }
    speckle(ctx, S, S, 9000, rng, ['rgba(60,60,58,0.35)', 'rgba(220,220,214,0.25)', 'rgba(100,96,90,0.3)'], 1.6);
    // stains: dark blotches (gum, water marks)
    for (let k = 0; k < 18; k++) {
      const x = rng() * S, y = rng() * S, r = 3 + rng() * (k < 3 ? 40 : 7);
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(40,38,34,${k < 3 ? 0.12 : 0.35})`); g.addColorStop(1, 'rgba(40,38,34,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    return finish(c, renderer);
  });
}

// Road paint with wear: white with alpha holes (alphaTest) where tyres scrubbed it off. 256 px = 4 m.
export function wornPaintTexture(renderer) {
  return cached('wornPaint', () => {
    const S = 256;
    const f = fbmField(S, 32, 4, 909);
    const [c] = dataCanvas(S, S, (d) => {
      for (let i = 0; i < S * S; i++) {
        // wheel tracks (two per lane across u) wear the paint more
        const x = i % S, lane = (x / S) * 4 % 1;
        const track = Math.exp(-(((lane - 0.28) / 0.09) ** 2)) + Math.exp(-(((lane - 0.72) / 0.09) ** 2));
        const v = f[i] - track * 0.14;
        const a = v > 0.3 ? 255 : 0;
        const t = 225 + Math.floor(f[i] * 30);
        d[i * 4] = t; d[i * 4 + 1] = t; d[i * 4 + 2] = t - 4; d[i * 4 + 3] = a;
      }
    });
    return finish(c, renderer);
  });
}

// Blue square crossing sign: white triangle with a walking figure on stripes. 128 px.
export function crossingSignTexture(renderer) {
  return cached('crossingSign', () => {
    const S = 128;
    const [c, ctx] = canvas(S, S);
    ctx.fillStyle = '#f4f4f0'; ctx.fillRect(0, 0, S, S);
    ctx.fillStyle = '#1d55b0'; ctx.fillRect(5, 5, S - 10, S - 10);
    ctx.fillStyle = '#f4f4f0';
    ctx.beginPath(); ctx.moveTo(S / 2, 14); ctx.lineTo(S - 14, S - 18); ctx.lineTo(14, S - 18); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#1a1a1a';
    for (let k = 0; k < 4; k++) ctx.fillRect(30 + k * 18, S - 30, 10, 6);   // stripes
    // walking figure
    ctx.beginPath(); ctx.arc(S / 2 + 2, 44, 6, 0, Math.PI * 2); ctx.fill();
    ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.strokeStyle = '#1a1a1a';
    ctx.beginPath(); ctx.moveTo(S / 2, 54); ctx.lineTo(S / 2 - 3, 76);                     // body
    ctx.moveTo(S / 2 - 3, 76); ctx.lineTo(S / 2 - 13, 92);                                   // back leg
    ctx.moveTo(S / 2 - 3, 76); ctx.lineTo(S / 2 + 8, 84); ctx.lineTo(S / 2 + 10, 94);        // front leg
    ctx.moveTo(S / 2, 58); ctx.lineTo(S / 2 - 12, 68);                                       // arms
    ctx.moveTo(S / 2, 58); ctx.lineTo(S / 2 + 10, 66);
    ctx.stroke();
    return finish(c, renderer, { repeat: false });
  });
}

export function checkerTexture(renderer) {
  const [c, ctx] = canvas(256, 64);
  for (let y = 0; y < 4; y++) for (let x = 0; x < 16; x++) {
    ctx.fillStyle = (x + y) % 2 ? '#111' : '#f4f4f4';
    ctx.fillRect(x * 16, y * 16, 16, 16);
  }
  const t = finish(c, renderer);
  t.magFilter = THREE.NearestFilter;
  return t;
}

export function bannerTexture(renderer, text, bg = '#c81d25') {
  const [c, ctx] = canvas(1024, 160);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, 1024, 160);
  for (let x = 0; x < 1024; x += 32) {
    ctx.fillStyle = (x / 32) % 2 ? '#111' : '#fafafa';
    ctx.fillRect(x, 0, 32, 18); ctx.fillStyle = (x / 32) % 2 ? '#fafafa' : '#111'; ctx.fillRect(x, 142, 32, 18);
  }
  ctx.fillStyle = '#fff';
  ctx.font = 'italic 900 92px "Arial Black", Impact, sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 4;
  ctx.fillText(text, 512, 84);
  return finish(c, renderer, { repeat: false });
}

export function signTexture(renderer, dir) {
  const [c, ctx] = canvas(128, 128);
  ctx.fillStyle = '#f7c815'; ctx.fillRect(0, 0, 128, 128);
  ctx.strokeStyle = '#111'; ctx.lineWidth = 8; ctx.strokeRect(6, 6, 116, 116);
  ctx.fillStyle = '#111';
  ctx.beginPath();
  for (let i = 0; i < 2; i++) {
    const o = i * 34 - 17;
    if (dir > 0) { ctx.moveTo(40 + o, 26); ctx.lineTo(78 + o, 64); ctx.lineTo(40 + o, 102); ctx.lineTo(56 + o, 102); ctx.lineTo(94 + o, 64); ctx.lineTo(56 + o, 26); }
    else { ctx.moveTo(88 - o, 26); ctx.lineTo(50 - o, 64); ctx.lineTo(88 - o, 102); ctx.lineTo(72 - o, 102); ctx.lineTo(34 - o, 64); ctx.lineTo(72 - o, 26); }
  }
  ctx.fill();
  return finish(c, renderer, { repeat: false });
}

export function windowTexture(renderer) {
  const [c, ctx] = canvas(64, 64);
  ctx.fillStyle = '#f0e6d2'; ctx.fillRect(0, 0, 64, 64);
  ctx.fillStyle = '#3a4a5a';
  ctx.fillRect(10, 14, 16, 18); ctx.fillRect(38, 14, 16, 18);
  ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(11, 15, 6, 16); ctx.fillRect(39, 15, 6, 16);
  ctx.fillStyle = '#6b4a2e'; ctx.fillRect(26, 40, 12, 24);
  return finish(c, renderer);
}

// City facades, one tile = 24 m x 24 m (8 floors of 3 m). Four styles share one layout function, so the
// night emissive map (`lit`) lines up with the day map:
//   0 concrete with punched windows, 1 red brick with tall sash windows, 2 glass curtain wall, 3 ribbon windows.
export const FACADE_STYLES = 4;
function facadeWindows(style, cell) {
  // window rectangles inside one floor cell (x, y, w, h), relative to the cell
  if (style === 0) return [[10, 12, cell - 20, cell - 26]];
  if (style === 1) return [[cell * 0.22, cell * 0.14, cell * 0.56, cell * 0.66]];
  if (style === 2) return [[2, 2, cell - 4, cell - 4]];
  return [[0, cell * 0.3, cell, cell * 0.42]];
}
export function facadeTexture(renderer, lit = false, style = 0) {
  return cached('facade' + style + (lit ? '-lit' : ''), () => {
    const S = 512, N = 8, cell = S / N;
    const [c, ctx] = canvas(S, S);
    const rng = mulberry32((lit ? 909 : 707) + style * 31);
    const base = ['#b9b6ae', '#8c4a37', '#2c3a44', '#d8ccb4'][style];
    ctx.fillStyle = lit ? '#000' : base; ctx.fillRect(0, 0, S, S);
    if (!lit) {
      const n = fbmField(S, 8, 4, 77 + style);
      const img = ctx.getImageData(0, 0, S, S);
      for (let i = 0; i < S * S; i++) {
        let v = (n[i] - 0.5) * (style === 2 ? 14 : 34);
        if (style === 1) {   // brick courses: 8 px rows, staggered 16 px bricks, light mortar lines
          const x = i % S, y = (i / S) | 0;
          const row = (y / 8) | 0, bx = (x + (row % 2) * 8) % 16;
          if (y % 8 === 0 || bx === 0) v += 38; else v += ((row * 7 + ((x + (row % 2) * 8) / 16 | 0) * 13) % 9 - 4) * 4;
        }
        img.data[i * 4] += v; img.data[i * 4 + 1] += v; img.data[i * 4 + 2] += v;
      }
      ctx.putImageData(img, 0, 0);
    }
    for (let y = 0; y < N; y++) {
      if (!lit) {
        if (style === 0) { ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(0, y * cell + cell - 6, S, 6); }   // floor band
        if (style === 1) { ctx.fillStyle = 'rgba(235,225,205,0.85)'; ctx.fillRect(0, y * cell + cell - 4, S, 4); }   // stone string course
        if (style === 3) { ctx.fillStyle = 'rgba(120,110,95,0.35)'; ctx.fillRect(0, y * cell + cell * 0.28, S, 2); ctx.fillRect(0, y * cell + cell * 0.73, S, 2); }
      }
      for (let x = 0; x < N; x++) {
        for (const [ox, oy, ww, wh] of facadeWindows(style, cell)) {
          const wx = x * cell + ox, wy = y * cell + oy;
          if (lit) {
            if (rng() < (style === 2 ? 0.26 : 0.38)) {
              const warm = rng();
              ctx.fillStyle = style === 2 ? (warm < 0.6 ? '#b8c8e0' : '#e0c090') : warm < 0.7 ? `rgb(255,${200 + Math.floor(rng() * 40)},${120 + Math.floor(rng() * 50)})` : warm < 0.9 ? '#dfe8ff' : '#9fd0ff';
              ctx.globalAlpha = 0.55 + rng() * 0.45;
              ctx.fillRect(wx, wy, ww, wh);
              ctx.globalAlpha = 1;
              if (rng() < 0.5) { ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(wx + ww * (0.2 + rng() * 0.5), wy, 3, wh); }
            }
            continue;
          }
          const b = 40 + Math.floor(rng() * 40);
          if (style === 2) {
            // curtain wall: sky reflection gradient across the whole facade, thin aluminium mullions
            const g = ctx.createLinearGradient(0, y * cell, 0, y * cell + cell);
            g.addColorStop(0, `rgb(${70 + b * 0.4},${110 + b * 0.5},${130 + b * 0.5})`); g.addColorStop(1, `rgb(${30 + b * 0.3},${50 + b * 0.3},${62 + b * 0.3})`);
            ctx.fillStyle = g; ctx.fillRect(wx, wy, ww, wh);
            ctx.fillStyle = 'rgba(200,210,215,0.9)'; ctx.fillRect(x * cell, y * cell, 2, cell); ctx.fillRect(x * cell, y * cell, cell, 2);
            continue;
          }
          const g = ctx.createLinearGradient(wx, wy, wx + ww, wy + wh);
          g.addColorStop(0, `rgb(${b + 50},${b + 70},${b + 90})`); g.addColorStop(0.55, `rgb(${b},${b + 10},${b + 22})`); g.addColorStop(1, `rgb(${b + 25},${b + 35},${b + 50})`);
          const frame = style === 1 ? '#efe8dc' : style === 3 ? '#4a4c50' : '#d8d4cc';
          ctx.fillStyle = frame; ctx.fillRect(wx - 3, wy - 3, ww + 6, wh + 6);
          ctx.fillStyle = g; ctx.fillRect(wx, wy, ww, wh);
          ctx.fillStyle = frame;
          if (style === 1) { ctx.fillRect(wx, wy + wh * 0.5 - 1.5, ww, 3); ctx.fillRect(wx + ww / 2 - 1, wy, 2, wh); ctx.fillStyle = 'rgba(230,220,200,0.95)'; ctx.fillRect(wx - 5, wy + wh + 2, ww + 10, 4); }   // sash bars + sill
          else if (style === 3) { for (let k = 1; k < 3; k++) ctx.fillRect(wx + (ww * k) / 3 - 1, wy, 2, wh); }
          else ctx.fillRect(wx + ww / 2 - 1.5, wy, 3, wh);
          if (rng() < 0.3) { ctx.fillStyle = `rgba(${200 + rng() * 50},${150 + rng() * 60},${100 + rng() * 80},0.7)`; ctx.fillRect(wx + 2, wy + 2, ww / 2 - 4, wh - 4); }   // curtains
        }
      }
    }
    return finish(c, renderer, { srgb: true });
  });
}

// Ground-floor shops: 24 m wide x 6 m tall per tile, four shopfronts with signs above the glass.
// `lit` = emissive map (shop windows and signs glowing at night).
const SHOP_SIGNS = [['CAFÉ', '#2d6a4f'], ['PIZZA', '#c0392b'], ['MARKT', '#1f5fa8'], ['BÄCKEREI', '#a0522d'], ['KIOSK', '#7d3c98'], ['MODE', '#222222'], ['BAR', '#b8860b'], ['APOTHEKE', '#1e8449'], ['BUCHLADEN', '#5d4037'], ['DÖNER', '#d35400'], ['FRISEUR', '#8e2c5a'], ['BLUMEN', '#3f7f3a'], ['OPTIKER', '#2c4f7c'], ['EISCAFÉ', '#d4a017']];
export const SHOP_VARIANTS = 3;
export function shopTexture(renderer, lit = false, variant = 0) {
  return cached('shops' + variant + (lit ? '-lit' : ''), () => {
    const W = 512, H = 128, shop = W / 4;
    const [c, ctx] = canvas(W, H);
    const rng = mulberry32(4242 + variant * 1013);
    // the four shop names come from their own stream (same for the day and the lit night texture), no repeats
    const nameRng = mulberry32(777);
    const order = SHOP_SIGNS.map((_, i) => i);
    for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(nameRng() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    ctx.fillStyle = lit ? '#000' : '#5a5650'; ctx.fillRect(0, 0, W, H);
    for (let k = 0; k < 4; k++) {
      const x0 = k * shop, [name, colr] = SHOP_SIGNS[order[(k + variant * 4) % order.length]];
      // sign band (top quarter), shop window, door
      const signY = 8, signH = 24, winY = 40, winH = 80;
      if (!lit) {
        ctx.fillStyle = '#7a756d'; ctx.fillRect(x0, 0, 3, H);
        ctx.fillStyle = colr; ctx.fillRect(x0 + 6, signY, shop - 12, signH);
        const g = ctx.createLinearGradient(0, winY, 0, winY + winH);
        g.addColorStop(0, '#5a6a78'); g.addColorStop(0.5, '#2a3138'); g.addColorStop(1, '#41505c');
        ctx.fillStyle = g; ctx.fillRect(x0 + 8, winY, shop - 44, winH);
        // goods behind the glass
        // shelves with small goods behind the glass
        for (let sh = 0; sh < 3; sh++) {
          const sy = winY + 28 + sh * 18;
          ctx.fillStyle = 'rgba(20,22,24,0.6)'; ctx.fillRect(x0 + 10, sy + 8, shop - 48, 2);
          for (let q = 0; q < 6; q++) { ctx.fillStyle = `hsla(${Math.floor(rng() * 360)},28%,${30 + rng() * 25}%,0.85)`; ctx.fillRect(x0 + 12 + rng() * (shop - 58), sy + 8 - (3 + rng() * 5), 3 + rng() * 5, 3 + rng() * 5); }
        }
        ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.beginPath(); ctx.moveTo(x0 + 14, winY); ctx.lineTo(x0 + 34, winY); ctx.lineTo(x0 + 14, winY + 40); ctx.fill();
        ctx.fillStyle = '#26221e'; ctx.fillRect(x0 + shop - 32, winY + 6, 22, winH - 6);   // door
        ctx.fillStyle = '#c9c2b4'; ctx.fillRect(x0 + shop - 14, winY + 44, 2, 6);
      } else {
        ctx.fillStyle = colr; ctx.globalAlpha = 0.9; ctx.fillRect(x0 + 6, signY, shop - 12, signH); ctx.globalAlpha = 1;
        if (rng() < 0.8) {
          const g = ctx.createLinearGradient(0, winY, 0, winY + winH);
          g.addColorStop(0, 'rgba(255,225,170,0.55)'); g.addColorStop(1, 'rgba(255,210,150,0.25)');
          ctx.fillStyle = g; ctx.fillRect(x0 + 8, winY, shop - 44, winH);
          ctx.fillStyle = '#000';   // shelves and goods as silhouettes against the light
          for (let sh = 0; sh < 3; sh++) { const sy = winY + 28 + sh * 18; ctx.fillRect(x0 + 10, sy + 8, shop - 48, 2); for (let q = 0; q < 5; q++) ctx.fillRect(x0 + 12 + rng() * (shop - 58), sy + 3, 3 + rng() * 5, 5); }
        }
      }
      ctx.fillStyle = lit ? '#fff6e0' : '#f4f1ea';
      ctx.font = 'bold 17px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(name, x0 + shop / 2, signY + signH / 2 + 1, shop - 20);
    }
    return finish(c, renderer, { srgb: true });
  });
}

// Blue overhead motorway sign with a destination and distance (fictional places).
export function highwaySignTexture(renderer, lines) {
  const [c, ctx] = canvas(512, 256);
  ctx.fillStyle = '#1d4fa8'; ctx.fillRect(0, 0, 512, 256);
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 8; ctx.strokeRect(10, 10, 492, 236);
  ctx.fillStyle = '#fff'; ctx.textBaseline = 'middle';
  ctx.font = 'bold 54px Arial, sans-serif';
  lines.forEach(([name, km], i) => {
    const y = 74 + i * 96;
    ctx.textAlign = 'left'; ctx.fillText(name, 34, y);
    ctx.textAlign = 'right'; ctx.fillText(km, 478, y);
  });
  // arrow up
  ctx.beginPath(); ctx.moveTo(256, 236); ctx.lineTo(256, 210); ctx.stroke();
  return finish(c, renderer, { repeat: false });
}
