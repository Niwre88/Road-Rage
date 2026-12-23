// Procedural traffic vehicles with smooth lofted bodies. Local: forward = -z. Origin on the ground at the vehicle centre.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { loft, lathe } from './loft.js';

import { getModel } from './assets.js';
import { maskMaterial } from './riderModel.js';
import { paletteMaterial } from './palette.js';

function strip(g) {
  const n = g.index ? g.toNonIndexed() : g;
  for (const k of Object.keys(n.attributes)) if (!['position', 'normal', 'uv'].includes(k)) n.deleteAttribute(k);
  if (!n.attributes.uv) n.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(n.attributes.position.count * 2), 2));
  return n;
}
function colorBy(geo, fn) {
  const g = strip(geo);
  const p = g.attributes.position, n = p.count;
  const a = new Float32Array(n * 3), c = new THREE.Color();
  for (let i = 0; i < n; i++) { c.set(fn(p.getX(i), p.getY(i), p.getZ(i))); a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  return g;
}
const col = (g, c) => colorBy(g, () => c);
const T = (g, x, y, z) => { g.translate(x, y, z); return g; };
const rbox = (w, h, d, r, x, y, z) => T(new RoundedBoxGeometry(w, h, d, 2, r), x, y, z);

const GLASS = 0x0c141c, TRIM = 0x1a1b1e, PLASTIC = 0x2a2b2e;

// Wheel: tyre + alloy rim, axle along x.
function wheel(r, w, x, y, z, side) {
  const tyre = col(new THREE.TorusGeometry(r - w * 0.42, w * 0.45, 10, 28).scale(1, 1, 1.1).rotateY(Math.PI / 2), 0x161616);
  const rim = col(lathe([[0, 0.0], [r * 0.6, 0.0], [r * 0.64, -0.02], [r * 0.62, -w * 0.4], [0, -w * 0.42]], 20).rotateZ(-side * Math.PI / 2).translate(side * w * 0.3, 0, 0), 0xb5bac2);
  const hub = col(new THREE.CylinderGeometry(r * 0.15, r * 0.15, 0.02, 10).rotateZ(Math.PI / 2).translate(side * (w * 0.3 + 0.01), 0, 0), 0x5a5e64);
  const spokes = [];
  for (let k = 0; k < 5; k++) {
    const a = (k / 5) * Math.PI * 2;
    spokes.push(col(new THREE.BoxGeometry(0.012, r * 1.05, 0.05).rotateX(a).translate(side * (w * 0.3 + 0.006), 0, 0), 0x9aa0a8));
  }
  return mergeGeometries([tyre, rim, hub, ...spokes]).translate(x, y, z);
}

// Car body = lower loft (paint, dark lower trim) + greenhouse loft (glass with body-coloured pillars and roof).
function carShape({ L, W, H, belt, roof, hoodZ, roofZ0, roofZ1, tailZ, wheelR, wheelZ, color, hatch = false }) {
  const h = L / 2, w = W / 2;
  const lowerCut = 0.42;
  const paintOrTrim = (x, y) => (y < lowerCut ? TRIM : color);
  const lower = colorBy(loft([
    { z: -h, cy: 0.62, w: w * 0.86, top: 0.08, bot: 0.22, n: 3.2 },
    { z: -h + 0.08, cy: 0.62, w: w * 0.97, top: 0.16, bot: 0.3, n: 4 },
    { z: -h + 0.5, cy: 0.64, w, top: belt - 0.64 - 0.04, bot: 0.34, n: 4.5 },
    { z: hoodZ, cy: 0.64, w, top: belt - 0.64, bot: 0.34, n: 4.5 },
    { z: tailZ, cy: 0.64, w, top: belt - 0.64 + 0.01, bot: 0.34, n: 4.5 },
    { z: h - 0.12, cy: 0.64, w: w * 0.97, top: belt - 0.66, bot: 0.32, n: 4 },
    { z: h, cy: 0.64, w: w * 0.88, top: belt - 0.72, bot: 0.24, n: 3.2 },
  ], { segments: 36, steps: 4 }), paintOrTrim);
  // greenhouse: windscreen rises from hoodZ to roofZ0, roof to roofZ1, rear screen down to tailZ (or a vertical hatch)
  const gw = w * 0.9;
  const mid = (belt + roof) / 2, half = (roof - belt) / 2;
  const tailEnd = hatch ? h - 0.06 : tailZ;
  const st = [
    { z: hoodZ, cy: belt + 0.01, w: gw * 0.98, top: 0.012, bot: 0.012, n: 5 },
    { z: hoodZ + (roofZ0 - hoodZ) * 0.5, cy: belt + half * 0.55, w: gw * 0.95, top: half * 0.55, bot: half * 0.55, n: 5 },
    { z: roofZ0, cy: mid, w: gw * 0.88, top: half, bot: half, n: 5 },
    { z: roofZ1, cy: mid, w: gw * 0.88, top: half, bot: half, n: 5 },
  ];
  if (hatch) st.push({ z: tailEnd - 0.08, cy: mid - 0.02, w: gw * 0.88, top: half * 0.95, bot: half * 0.95, n: 5 }, { z: tailEnd, cy: mid - 0.05, w: gw * 0.86, top: half * 0.8, bot: half * 0.9, n: 5 });
  else st.push({ z: roofZ1 + (tailZ - roofZ1) * 0.55, cy: belt + half * 0.5, w: gw * 0.93, top: half * 0.5, bot: half * 0.5, n: 5 }, { z: tailZ, cy: belt + 0.01, w: gw * 0.97, top: 0.012, bot: 0.012, n: 5 });
  const pillar = (z) => Math.abs(z - hoodZ - 0.06) < 0.07 || Math.abs(z - (roofZ0 + roofZ1) / 2 + 0.05) < 0.05 || Math.abs(z - (hatch ? tailEnd - 0.12 : roofZ1 + 0.12)) < 0.1;
  const green = colorBy(loft(st, { segments: 36, steps: 4 }), (x, y, z) => {
    if (y > roof - 0.05) return color;                        // roof
    if (y < belt + 0.035) return TRIM;                        // window seals
    if (Math.abs(x) > gw * 0.6 && pillar(z)) return color;    // pillars on the sides
    return GLASS;
  });
  const parts = [lower, green];
  // wheel arches (dark) on both sides
  for (const z of wheelZ) for (const sx of [-1, 1]) {
    parts.push(col(new THREE.CircleGeometry(wheelR + 0.07, 20, 0, Math.PI).rotateY(sx * Math.PI / 2).translate(sx * (w + 0.005), wheelR + 0.02, z), 0x0a0a0a));
  }
  return mergeGeometries(parts);
}

function trims(L, W, lightY, { truckFront = false } = {}) {
  const h = L / 2, w = W / 2;
  const misc = [], lights = [];
  // bumpers, grille, mirrors, plates
  misc.push(col(rbox(W * 0.96, 0.18, 0.14, 0.05, 0, 0.36, -h + 0.04), PLASTIC), col(rbox(W * 0.96, 0.18, 0.14, 0.05, 0, 0.38, h - 0.04), PLASTIC));
  if (!truckFront) misc.push(col(rbox(W * 0.42, 0.12, 0.03, 0.02, 0, lightY - 0.03, -h - 0.005), 0x111111));
  misc.push(col(rbox(0.36, 0.09, 0.02, 0.01, 0, 0.5, h + 0.03), 0xf0f0e8));
  const tails = [];
  for (const sx of [-1, 1]) {
    lights.push(col(rbox(0.3, 0.09, 0.04, 0.025, sx * (w - 0.24), lightY, -h - 0.0), 0xfff4dc));
    tails.push(col(rbox(0.28, 0.1, 0.04, 0.025, sx * (w - 0.22), lightY + 0.02, h + 0.0), 0xff1608));
  }
  return { misc: mergeGeometries(misc), lights: mergeGeometries(lights), tails: mergeGeometries(tails) };
}

// A soft disc over the rim face: traffic is always moving, so the spokes are permanently smeared.
const blurCache = new Map();
function wheelBlurGeo(r, w, sx) {
  const key = r + ':' + w + ':' + sx;
  if (!blurCache.has(key)) {
    const g = new THREE.CircleGeometry(r * 0.62, 24).rotateY(sx * Math.PI / 2).translate(sx * (w * 0.3 + 0.015), 0, 0);
    g.userData.shared = true;
    blurCache.set(key, g);
  }
  return blurCache.get(key);
}
const wheelCache = new Map();
function wheelGeo(r, w, sx) {
  const key = r + ':' + w + ':' + sx;
  if (!wheelCache.has(key)) { const g = wheel(r, w, 0, 0, 0, sx); g.userData.shared = true; wheelCache.set(key, g); }
  return wheelCache.get(key);
}

const shapeCache = new Map();
function build(kind, color) {
  const key = kind + ':' + color;
  if (shapeCache.has(key)) return shapeCache.get(key);
  let body, extra = null, t = null;
  const wheelList = [];
  // one wheel geometry per side, placed by the model so it can spin
  const W_ = (r, w, x, y, z, sx) => { wheelList.push({ r, w, x, y, z, sx }); };
  if (kind === 'car' || kind === 'hatch' || kind === 'police') {
    const car = kind !== 'hatch';
    const L = car ? 4.4 : 3.9, W = car ? 1.82 : 1.74, r = 0.32;
    const wz = car ? [-1.38, 1.38] : [-1.22, 1.2];
    body = carShape({ L, W, belt: 0.92, roof: car ? 1.42 : 1.46, hoodZ: car ? -0.95 : -0.7, roofZ0: car ? -0.3 : -0.05, roofZ1: car ? 0.75 : 1.4, tailZ: car ? 1.42 : 1.9, wheelR: r, wheelZ: wz, color, hatch: !car });
    if (kind === 'police') {
      // blue band along the doors, light bar on the roof
      const c = body.attributes.color, p = body.attributes.position, blue = new THREE.Color(0x1d3c8f), white = new THREE.Color(color);
      for (let i = 0; i < p.count; i++) {
        const y = p.getY(i), x = p.getX(i);
        const isPaint = Math.abs(c.getX(i) - white.r) < 0.02 && Math.abs(c.getY(i) - white.g) < 0.02;
        if (isPaint && Math.abs(x) > W / 2 - 0.14 && y > 0.6 && y < 0.8) c.setXYZ(i, blue.r, blue.g, blue.b);
      }
      extra = col(rbox(1.1, 0.1, 0.26, 0.03, 0, 1.47, 0.1), 0x222326);
      t = trims(L, W, 0.72);
      t.bar = [col(rbox(0.5, 0.09, 0.22, 0.03, -0.27, 1.55, 0.1), 0x2050ff), col(rbox(0.5, 0.09, 0.22, 0.03, 0.27, 1.55, 0.1), 0xff2030)];
    }
    wz.forEach((z) => [-1, 1].forEach((sx) => W_(r, 0.22, sx * (W / 2 - 0.11), r, z, sx)));
    if (!t) t = trims(L, W, 0.72);
    // mirrors, door handles, rubbing strips, a chrome line under the windows
    const det = [];
    const doors = car ? [-0.35, 0.55] : [-0.1];
    for (const sx of [-1, 1]) {
      const hood = car ? -0.95 : -0.7;
      det.push(col(rbox(0.16, 0.1, 0.09, 0.03, sx * (W / 2 + 0.06), 0.98, hood + 0.22), color));            // mirror housing
      det.push(col(rbox(0.012, 0.075, 0.07, 0.01, sx * (W / 2 + 0.105), 0.98, hood + 0.27), 0x404850));      // mirror glass
      det.push(col(rbox(0.06, 0.03, 0.05, 0.01, sx * (W / 2 + 0.02), 0.95, hood + 0.2), TRIM));               // mirror arm
      for (const z of doors) det.push(col(rbox(0.02, 0.028, 0.13, 0.01, sx * (W / 2 + 0.004), 0.83, z), 0x9aa0a8));   // handles
      det.push(col(rbox(0.02, 0.045, L * 0.56, 0.015, sx * (W / 2 + 0.002), 0.56, car ? 0 : 0.1), TRIM));     // rubbing strip
      det.push(col(rbox(0.012, 0.014, car ? 1.95 : 2.1, 0.006, sx * (W / 2 * 0.9 + 0.004), 0.935, car ? 0.22 : 0.45), 0xb8bec6));   // window chrome
    }
    det.push(col(rbox(0.36, 0.09, 0.02, 0.01, 0, 0.42, -L / 2 - 0.05), 0xf0f0e8));                            // front plate
    for (const sx of [-1, 1]) det.push(col(new THREE.CircleGeometry(0.045, 12).translate(sx * (W / 2 - 0.25), 0.4, -L / 2 - 0.035).rotateY(0), 0xdfe6ee));   // fog lights
    extra = extra ? mergeGeometries([extra, ...det]) : mergeGeometries(det);
  } else if (kind === 'pickup') {
    const L = 5.4, W = 1.98, r = 0.38;
    const wz = [-1.7, 1.55];
    // cab-only greenhouse, open bed at the back
    body = carShape({ L, W, belt: 1.12, roof: 1.78, hoodZ: -1.1, roofZ0: -0.55, roofZ1: 0.25, tailZ: 0.38, wheelR: r, wheelZ: wz, color, hatch: false });
    extra = mergeGeometries([col(rbox(W - 0.18, 0.06, 2.0, 0.02, 0, 1.05, 1.55), 0x1c1c1e), col(rbox(0.06, 0.4, 0.06, 0.02, 0, 1.3, 0.43), TRIM)]);
    wz.forEach((z) => [-1, 1].forEach((sx) => W_(r, 0.26, sx * (W / 2 - 0.12), r, z, sx)));
    t = trims(L, W, 0.86);
  } else if (kind === 'van') {
    const L = 5.2, W = 2.0, r = 0.36, h = L / 2;
    const wz = [-1.65, 1.65];
    const lower = colorBy(loft([
      { z: -h, cy: 0.85, w: 0.88, top: 0.2, bot: 0.42, n: 3.5 },
      { z: -h + 0.15, cy: 0.9, w: 0.98, top: 0.32, bot: 0.5, n: 4.5 },
      { z: -h + 0.75, cy: 1.2, w: 1.0, top: 0.95, bot: 0.8, n: 5.5 },
      { z: h - 0.1, cy: 1.2, w: 1.0, top: 1.0, bot: 0.8, n: 5.5 },
      { z: h, cy: 1.2, w: 0.94, top: 0.94, bot: 0.76, n: 5 },
    ], { segments: 40, steps: 5 }), (x, y, z) => {
      if (y < 0.5) return TRIM;
      if (z < -h + 0.95 && y > 1.15 && y < 2.0 && Math.abs(x) < 0.86) return GLASS;                    // windscreen
      if (z > -h + 0.55 && z < -h + 1.35 && y > 1.3 && y < 1.95 && Math.abs(x) > 0.8) return GLASS;   // cab door windows
      if (z > -h + 1.6 && z < h - 0.5 && y > 1.4 && y < 1.85 && Math.abs(x) > 0.9) return GLASS;      // side windows
      return color;
    });
    const arches = wz.flatMap((z) => [-1, 1].map((sx) => col(new THREE.CircleGeometry(r + 0.07, 20, 0, Math.PI).rotateY(sx * Math.PI / 2).translate(sx * 1.005, r + 0.02, z), 0x0a0a0a)));
    body = mergeGeometries([lower, ...arches]);
    const det = [];
    for (const sx of [-1, 1]) {
      det.push(col(rbox(0.025, 0.6, 0.72, 0.04, sx * 1.0, 1.63, -h + 0.97), GLASS));                     // cab door window
      det.push(col(rbox(0.025, 0.44, 1.2, 0.04, sx * 1.0, 1.63, -h + 2.25), GLASS));                     // side windows
      det.push(col(rbox(0.025, 0.44, 0.9, 0.04, sx * 1.0, 1.63, h - 1.0), GLASS));
      det.push(col(rbox(0.02, 1.3, 0.02, 0.008, sx * 1.004, 1.15, -h + 1.4), 0x101114));                 // door seams
      det.push(col(rbox(0.02, 1.3, 0.02, 0.008, sx * 1.004, 1.15, -h + 1.62 + 1.1), 0x101114));
      det.push(col(rbox(0.03, 0.03, 0.18, 0.01, sx * 1.01, 1.12, -h + 1.25), 0x2a2b2e));                 // handle
      det.push(col(rbox(0.04, 0.24, 0.14, 0.03, sx * 1.1, 1.65, -h + 0.55), 0x1a1b1e));                   // big mirrors
      det.push(col(rbox(0.12, 0.03, 0.03, 0.01, sx * 1.03, 1.6, -h + 0.58), 0x1a1b1e));
      det.push(col(rbox(0.025, 0.07, h * 1.6, 0.02, sx * 1.003, 0.66, 0), TRIM));                       // rubbing strip
    }
    det.push(col(rbox(1.5, 0.55, 0.025, 0.04, 0, 1.6, h + 0.005), GLASS));                              // rear windows
    det.push(col(rbox(0.02, 1.35, 0.03, 0.008, 0, 1.15, h + 0.012), 0x101114));                          // rear door split
    extra = mergeGeometries(det);
    wz.forEach((z) => [-1, 1].forEach((sx) => W_(r, 0.24, sx * (W / 2 - 0.12), r, z, sx)));
    t = trims(L, W, 0.85);
  } else {
    // truck: cab + box trailer
    const L = 9.5, W = 2.5, r = 0.5, h = L / 2;
    const wz = [-h + 1.2, h - 2.6, h - 1.3];
    const cab = colorBy(loft([
      { z: -h, cy: 1.55, w: 1.15, top: 1.35, bot: 0.95, n: 6 },
      { z: -h + 0.12, cy: 1.6, w: 1.24, top: 1.45, bot: 1.0, n: 7 },
      { z: -h + 2.1, cy: 1.6, w: 1.24, top: 1.45, bot: 1.0, n: 7 },
      { z: -h + 2.2, cy: 1.6, w: 1.2, top: 1.35, bot: 0.95, n: 6 },
    ], { segments: 40, steps: 4 }), (x, y, z) => {
      if (y < 0.85) return TRIM;
      if (y > 1.75 && y < 2.65 && (z < -h + 0.2 || (Math.abs(x) > 1.1 && z < -h + 1.1))) return GLASS;
      return color;
    });
    const trailer = colorBy(new RoundedBoxGeometry(W, 2.9, L - 2.5, 2, 0.05).translate(0, 2.25, 1.2), (x, y) => (y < 0.9 ? TRIM : 0xe9e9e4));
    const chassis = col(new THREE.BoxGeometry(W - 0.2, 0.3, L).translate(0, 0.62, 0), 0x222222);
    body = mergeGeometries([cab, trailer, chassis]);
    const det = [];
    const tz0 = 1.2 - (L - 2.5) / 2, tz1 = 1.2 + (L - 2.5) / 2;
    // trailer: vertical ribs, a coloured band, rear doors with lock bars, side guards and underrun bar
    for (let z = tz0 + 0.4; z < tz1 - 0.2; z += 0.62) for (const sx of [-1, 1]) det.push(col(rbox(0.03, 2.75, 0.06, 0.01, sx * (W / 2 + 0.012), 2.25, z), 0xcfd0cc));
    for (const sx of [-1, 1]) {
      det.push(col(rbox(0.035, 0.32, L - 2.7, 0.02, sx * (W / 2 + 0.02), 2.9, 1.2), color));                   // livery band
      det.push(col(rbox(0.03, 0.05, L - 2.7, 0.015, sx * (W / 2 + 0.03), 2.68, 1.2), 0x2a2b2e));
      det.push(col(rbox(0.05, 0.08, 2.6, 0.02, sx * (W / 2 - 0.08), 0.62, 0.3), 0x9aa0a8));                    // side guard rails
      det.push(col(rbox(0.05, 0.08, 2.6, 0.02, sx * (W / 2 - 0.08), 0.42, 0.3), 0x9aa0a8));
      det.push(col(new THREE.CylinderGeometry(0.28, 0.28, 1.1, 16).rotateX(Math.PI / 2).translate(sx * (W / 2 - 0.3), 0.75, -h + 2.55), 0xb8bec6));   // fuel tanks
      det.push(col(new THREE.CylinderGeometry(0.07, 0.07, 1.4, 10).translate(sx * (W / 2 - 0.12), 3.0, -h + 2.25), 0xa8adb4));   // exhaust stacks
      det.push(col(rbox(0.05, 0.42, 0.2, 0.03, sx * (W / 2 + 0.2), 2.35, -h + 0.25), 0x1a1b1e));               // mirrors
      det.push(col(rbox(0.22, 0.04, 0.04, 0.015, sx * (W / 2 + 0.08), 2.5, -h + 0.25), 0x1a1b1e));
      det.push(col(rbox(0.03, 0.55, 0.035, 0.01, sx * 0.62, 2.0, tz1 + 0.02), 0x9aa0a8));                       // lock bars
    }
    det.push(col(rbox(0.03, 2.7, 0.03, 0.01, 0, 2.25, tz1 + 0.012), 0x8a8c88));                                // door split
    det.push(col(rbox(W - 0.2, 0.12, 0.1, 0.03, 0, 0.55, tz1 + 0.05), 0xc8c9c4));                             // underrun bar
    // cab front: grille with chrome slats, a crisp windscreen, sun visor, bumper
    det.push(col(rbox(1.5, 0.75, 0.04, 0.05, 0, 1.25, -h - 0.01), 0x1a1b1e));
    for (let k = 0; k < 5; k++) det.push(col(rbox(1.42, 0.03, 0.03, 0.01, 0, 0.97 + k * 0.14, -h - 0.035), 0xb8bec6));
    det.push(col(rbox(2.05, 0.85, 0.03, 0.06, 0, 2.2, -h - 0.012), GLASS));
    det.push(col(rbox(2.2, 0.12, 0.25, 0.04, 0, 2.72, -h + 0.02), color));
    det.push(col(rbox(W - 0.1, 0.3, 0.2, 0.05, 0, 0.62, -h - 0.04), 0x2a2b2e));
    extra = mergeGeometries(det);
    wz.forEach((z) => [-1, 1].forEach((sx) => W_(r, 0.32, sx * (W / 2 - 0.16), r, z, sx)));
    t = trims(L, W, 0.95, { truckFront: true });
  }
  const misc = mergeGeometries([t.misc, ...(extra ? [extra] : [])]);
  const res = { body, misc, light: t.lights, tail: t.tails, wheels: wheelList.map((w) => ({ ...w, geo: wheelGeo(w.r, w.w, w.sx) })), bar: t.bar || null };
  for (const g of [body, misc, t.lights, t.tails, ...(t.bar || [])]) g.userData.shared = true;
  shapeCache.set(key, res);
  return res;
}

let mats = null;
function materials() {
  if (!mats) {
    mats = {
      paint: new THREE.MeshPhysicalMaterial({ vertexColors: true, metalness: 0.35, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.08 }),
      misc: new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.35, roughness: 0.5, side: THREE.DoubleSide }),
      wheel: new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.4, roughness: 0.55 }),
      glow: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false, color: new THREE.Color(2, 2, 2) }),
      tail: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false, color: new THREE.Color(0.9, 0.9, 0.9) }),
      blur: new THREE.MeshStandardMaterial({ color: 0x8e939a, metalness: 0.5, roughness: 0.4, transparent: true, opacity: 0.72, depthWrite: false }),
      brake: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false, color: new THREE.Color(4.5, 4.5, 4.5) }),
      barA: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false, color: new THREE.Color(4, 4, 4) }),
      barB: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false, color: new THREE.Color(0.25, 0.25, 0.25) }),
    };
    // windows are the darkest, bluish vertex colour of the body: make them smooth glass that mirrors the sky
    const glassify = (sh) => {
      const isGlass = '(vColor.b > vColor.r * 2.0 && max(vColor.r, max(vColor.g, vColor.b)) < 0.03)';
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\n if ${isGlass} roughnessFactor = 0.04;`)
        .replace('#include <lights_fragment_maps>', `#include <lights_fragment_maps>\n if ${isGlass} { radiance *= 4.5; }`);
    };
    mats.paint.onBeforeCompile = glassify;
    mats.paint.customProgramCacheKey = () => 'carpaint-glass';
    mats.misc.onBeforeCompile = glassify;
    mats.misc.customProgramCacheKey = () => 'carmisc-glass';
    for (const m of Object.values(mats)) m.userData.shared = true;
  }
  return mats;
}

// Police light bars blink in sync everywhere.
export function updateCarFx(time) {
  const m = materials();
  const on = Math.floor(time * 5) % 2 === 0;
  m.barA.color.setScalar(on ? 4 : 0.25);
  m.barB.color.setScalar(on ? 0.25 : 4);
}

export function carMaterials() { return materials(); }

// ---------- vehicles modelled in Blender (tools/blender/car.py) ----------
const WHEELS = {   // axle positions, track, radius
  car: { z: [-1.36, 1.3], x: 0.7975, r: 0.325 }, hatch: { z: [-1.2, 1.22], x: 0.7475, r: 0.31 }, pickup: { z: [-1.72, 1.6], x: 0.8725, r: 0.4 },
  van: { z: [-1.75, 1.5], x: 0.8725, r: 0.35 }, truck: { z: [-3.55, 2.2, 3.35], x: 1.055, r: 0.5 },
};
const paints = new Map();
function carPaint(src, color) {
  const key = src.uuid + color;
  if (!paints.has(key)) {
    // green channel of the mask = windows: dark, very smooth glass
    const m = maskMaterial(src, { main: color, contrast: 0x0b1016, dark: 0x121315, roughness: 0.3, darkRoughness: 0.6, contrastRoughness: 0.03, clearcoat: 1, metalness: 0.25 });
    m.userData.shared = true;
    paints.set(key, m);
  }
  return paints.get(key);
}
function blenderCar(kind, color) {
  const model = getModel('cars'), base = kind === 'police' ? 'car' : kind;
  if (!model || !model.parts[base + '_lack']) return null;
  const P = (n) => model.parts[base + '_' + n], M = materials(), W = WHEELS[base], root = new THREE.Group();
  const add = (geo, mat, list, shadow = true) => { const m = new THREE.Mesh(geo, mat); m.castShadow = shadow; root.add(m); if (list) list.push(m); return m; };
  const near = [], far = [], paint = carPaint(P('lack').material, kind === 'police' ? 0xf2f3f4 : color), plain = paletteMaterial();
  add(P('lack').geometry, paint, near); add(P('teile').geometry, plain, near);
  add(P('lackFern').geometry, paint, far); add(P('teileFern').geometry, plain, far);
  const head = add(P('licht').geometry, M.glow, null, false), tail = add(P('rueck').geometry, M.tail, null, false);
  const wheels = [];
  for (const z of W.z) for (const sx of [-1, 1]) {
    const m = add(P('rad').geometry, plain, near);
    m.position.set(sx * W.x, W.r, z); m.scale.x = sx;
    wheels.push(m);
  }
  if (kind === 'police') {
    add(model.parts.police_teile.geometry, plain);
    add(model.parts.police_blauA.geometry, M.barA, null, false); add(model.parts.police_blauB.geometry, M.barB, null, false);
  }
  let roll = 0, isFar = null;
  root.userData.lights = { head, tail };
  root.userData.update = (dt, speed, braking, distant = false) => {
    if (distant !== isFar) { isFar = distant; for (const m of near) m.visible = !distant; for (const m of far) m.visible = distant; }
    roll -= (speed * dt) / W.r;
    if (!distant) for (const m of wheels) m.rotation.x = roll;
    tail.material = braking ? M.brake : M.tail;
  };
  root.userData.update(0, 0, false);
  return root;
}

export function createCarModel(kind, color) {
  const made = blenderCar(kind, color);
  if (made) return made;
  const g = build(kind, color);
  const M = materials();
  const root = new THREE.Group();
  const bodyM = new THREE.Mesh(g.body, M.paint);
  const miscM = new THREE.Mesh(g.misc, M.misc);
  const lightM = new THREE.Mesh(g.light, M.glow);
  const tailM = new THREE.Mesh(g.tail, M.tail);
  bodyM.castShadow = miscM.castShadow = true;
  root.add(bodyM, miscM, lightM, tailM);
  const wheels = g.wheels.map((w) => {
    const m = new THREE.Mesh(w.geo, M.wheel);
    m.position.set(w.x, w.y, w.z);
    m.castShadow = true;
    m.add(new THREE.Mesh(wheelBlurGeo(w.r, w.w, w.sx), M.blur));
    root.add(m);
    return { m, r: w.r };
  });
  if (g.bar) root.add(new THREE.Mesh(g.bar[0], M.barA), new THREE.Mesh(g.bar[1], M.barB));
  let roll = 0;
  root.userData.lights = { head: lightM, tail: tailM };
  root.userData.update = (dt, speed, braking) => {
    roll -= (speed * dt) / wheels[0].r;
    for (const w of wheels) w.m.rotation.x = roll;
    tailM.material = braking ? M.brake : M.tail;
  };
  return root;
}
