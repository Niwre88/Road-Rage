// Procedural traffic vehicles with smooth lofted bodies. Local: forward = -z. Origin on the ground at the vehicle centre.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { loft, lathe } from './loft.js';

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
      brake: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false, color: new THREE.Color(4.5, 4.5, 4.5) }),
      barA: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false, color: new THREE.Color(4, 4, 4) }),
      barB: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false, color: new THREE.Color(0.25, 0.25, 0.25) }),
    };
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

export function createCarModel(kind, color) {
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
