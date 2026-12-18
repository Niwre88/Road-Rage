// Procedural canvas textures (no image files needed).
import * as THREE from 'three';
import { mulberry32 } from '../core/rng.js';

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

// Road surface: 15 m wide (u 0..1), 12 m long per repeat (v).
// Lanes: oncoming 2 | yellow double centre | 2 same direction. White edge lines, dashed lane lines.
export function asphaltTexture(renderer, halfWidth = 7.5) {
  const W = 1024, H = 1024;
  const [c, ctx] = canvas(W, H);
  const rng = mulberry32(99);
  const pxPerM = W / (halfWidth * 2);
  ctx.fillStyle = '#5a5b62';
  ctx.fillRect(0, 0, W, H);
  speckle(ctx, W, H, 60000, rng, ['#4d4e55', '#66676e', '#55565c', '#707178', '#48494f'], 2.2);
  // subtle tyre-worn tracks in every lane
  const lanes = [-5.6, -1.9, 1.9, 5.6];
  for (const lx of lanes) {
    for (const off of [-0.6, 0.6]) {
      const x = (lx + off + halfWidth) * pxPerM;
      const g = ctx.createLinearGradient(x - 18, 0, x + 18, 0);
      g.addColorStop(0, 'rgba(30,30,34,0)'); g.addColorStop(0.5, 'rgba(30,30,34,0.22)'); g.addColorStop(1, 'rgba(30,30,34,0)');
      ctx.fillStyle = g; ctx.fillRect(x - 18, 0, 36, H);
    }
  }
  // cracks / patches
  for (let i = 0; i < 14; i++) {
    ctx.strokeStyle = `rgba(35,35,40,${0.25 + rng() * 0.3})`;
    ctx.lineWidth = 1 + rng() * 1.5;
    ctx.beginPath();
    let x = rng() * W, y = rng() * H;
    ctx.moveTo(x, y);
    for (let k = 0; k < 6; k++) { x += (rng() - 0.5) * 50; y += rng() * 30; ctx.lineTo(x, y); }
    ctx.stroke();
  }
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = `rgba(70,70,78,${0.35 + rng() * 0.2})`;
    ctx.fillRect(rng() * W, rng() * H, 60 + rng() * 120, 40 + rng() * 140);
  }
  const lineW = 0.14 * pxPerM;
  const paint = (x, y, w, h, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
    // worn paint
    ctx.fillStyle = 'rgba(90,91,98,0.35)';
    for (let i = 0; i < (w * h) / 40; i++) ctx.fillRect(x + rng() * w, y + rng() * h, 1.5, 1.5);
  };
  // edge lines
  paint(0.25 * pxPerM, 0, lineW, H, '#f2f2ee');
  paint(W - 0.25 * pxPerM - lineW, 0, lineW, H, '#f2f2ee');
  // yellow double centre line
  const cx = W / 2;
  paint(cx - lineW * 1.6, 0, lineW, H, '#f3c62b');
  paint(cx + lineW * 0.6, 0, lineW, H, '#f3c62b');
  // dashed lane lines: 3 m dash, 9 m gap → one dash per 12 m texture repeat
  const dash = (3 / 12) * H;
  for (const lx of [-3.75, 3.75]) {
    const x = (lx + halfWidth) * pxPerM - lineW / 2;
    paint(x, H * 0.1, lineW, dash, '#f2f2ee');
  }
  return finish(c, renderer);
}

export function grassTexture(renderer, base = '#6a9a3a', seed = 5) {
  const S = 256;
  const [c, ctx] = canvas(S, S);
  const rng = mulberry32(seed);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, S, S);
  // grey-scale detail; tinted by vertex colours
  speckle(ctx, S, S, 9000, rng, ['#e8e8e8', '#d6d6d6', '#f4f4f4', '#c8c8c8', '#ffffff', '#bdbdbd'], 2.5);
  for (let i = 0; i < 400; i++) {
    ctx.strokeStyle = rng() < 0.5 ? 'rgba(255,255,255,0.5)' : 'rgba(160,160,160,0.35)';
    ctx.lineWidth = 1;
    const x = rng() * S, y = rng() * S;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (rng() - 0.5) * 3, y - 3 - rng() * 4); ctx.stroke();
  }
  return finish(c, renderer);
}

export function gravelTexture(renderer) {
  const S = 256;
  const [c, ctx] = canvas(S, S);
  const rng = mulberry32(17);
  ctx.fillStyle = '#d8d8d8';
  ctx.fillRect(0, 0, S, S);
  speckle(ctx, S, S, 12000, rng, ['#bbbbbb', '#eeeeee', '#a8a8a8', '#cfcfcf', '#999999'], 3);
  return finish(c, renderer);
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
