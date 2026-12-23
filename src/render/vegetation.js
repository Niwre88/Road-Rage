// Trees made of bark meshes + alpha-tested foliage cards, smooth rocks, cacti and wind-swept grass clumps.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { mulberry32, randRange } from '../core/rng.js';
import { fbm2 } from '../core/noise.js';
import { barkTexture, foliageTexture, rockTexture } from './textures.js';
import { getModel } from './assets.js';

export const wind = { value: 0 };

// ---------- geometry helpers ----------
// Tapered tube from a to b (with optional bend), uv.x around, uv.y along (metres / 2).
function branch(a, b, r0, r1, seg = 7, bend = null) {
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
  const pts = [];
  const steps = bend ? 4 : 1;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const p = va.clone().lerp(vb, t);
    if (bend) p.add(new THREE.Vector3(...bend).multiplyScalar(Math.sin(t * Math.PI) * 0.5 + t * t * 0.5));
    pts.push(p);
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  const g = new THREE.TubeGeometry(curve, steps * 2, 1, seg, false);
  // taper: scale each ring towards the curve point
  const pos = g.attributes.position, uv = g.attributes.uv;
  const len = va.distanceTo(vb);
  const ring = seg + 1;
  for (let i = 0; i < pos.count; i++) {
    const t = Math.floor(i / ring) / (steps * 2);
    const c = curve.getPoint(t);
    const r = r0 + (r1 - r0) * t;
    pos.setXYZ(i, c.x + (pos.getX(i) - c.x) * r, c.y + (pos.getY(i) - c.y) * r, c.z + (pos.getZ(i) - c.z) * r);
    uv.setXY(i, uv.getY(i) * Math.max(1, Math.round(r0 * 6)), t * len / 2);
  }
  g.computeVertexNormals();
  return g;
}

// Foliage cards scattered in an ellipsoid. Normals point away from the crown centre (soft, round shading);
// vertex colour darkens the inside of the crown (cheap ambient occlusion).
function crownCards(rng, center, radii, count, size, opts = {}) {
  const pos = [], nrm = [], uv = [], col = [], idx = [];
  const c = new THREE.Vector3(...center);
  const R = new THREE.Vector3(...radii);
  const up = new THREE.Vector3(0, 1, 0);
  for (let k = 0; k < count; k++) {
    // point biased towards the crown surface
    let d;
    do { d = new THREE.Vector3(rng() * 2 - 1, rng() * 2 - 1, rng() * 2 - 1); } while (d.lengthSq() > 1 || d.lengthSq() < 0.01);
    const shell = 0.45 + 0.55 * Math.pow(rng(), 0.4);
    d.normalize().multiplyScalar(shell);
    const p = new THREE.Vector3(d.x * R.x, d.y * R.y, d.z * R.z).add(c);
    // card orientation: mostly facing outward, random roll
    const out = d.clone().normalize();
    const n = out.clone().lerp(new THREE.Vector3(rng() - 0.5, rng() - 0.5, rng() - 0.5).normalize(), 0.55).normalize();
    const t1 = new THREE.Vector3().crossVectors(n, Math.abs(n.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : up).normalize();
    const t2 = new THREE.Vector3().crossVectors(n, t1).normalize();
    const roll = rng() * Math.PI * 2;
    const ax = t1.clone().multiplyScalar(Math.cos(roll)).add(t2.clone().multiplyScalar(Math.sin(roll)));
    const ay = new THREE.Vector3().crossVectors(n, ax);
    const s = size * (0.75 + rng() * 0.5) / 2;
    const base = pos.length / 3;
    for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      const q = p.clone().addScaledVector(ax, u * s).addScaledVector(ay, v * s);
      pos.push(q.x, q.y, q.z);
      // per-vertex normal from the crown centre: smooth light across neighbouring cards
      const e = q.clone().sub(c); e.set(e.x / R.x, e.y / R.y + 0.15, e.z / R.z);
      const shell2 = Math.min(1.2, e.length());
      const sn = e.normalize().lerp(up, 0.2).normalize();
      nrm.push(sn.x, sn.y, sn.z);
      uv.push(u * 0.5 + 0.5, v * 0.5 + 0.5);
      const ao = Math.max(0.25, Math.min(1, 0.2 + shell2 * 0.75 + e.y * 0.12)) * (opts.ao || 1);
      col.push(ao, ao, ao);
    }
    idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
  }
  return cardGeometry(pos, nrm, uv, col, idx);
}
function cardGeometry(pos, nrm, uv, col, idx) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  return g;
}

// Conifer: whorls of drooping needle sprays around a tall trunk, a staggered second layer between the
// whorls and an inner fill of cards, so the silhouette is dense and the trunk only shows near the base.
function coniferCards(rng, height, radius, whorls, layer2 = true) {
  const pos = [], nrm = [], uv = [], col = [], idx = [];
  const spray = (y, r, a, droop, wScale, ao, simple = false) => {
    const dir = new THREE.Vector3(Math.cos(a), 0, Math.sin(a));
    const side = new THREE.Vector3(-dir.z, 0, dir.x);
    const w = (r * 0.95 + 0.8) * wScale;
    const inner = new THREE.Vector3(0, y + 0.25, 0).addScaledVector(dir, -0.15);
    const mid = inner.clone().addScaledVector(dir, r * 0.5).add(new THREE.Vector3(0, droop * r * 0.25, 0));
    const outer = inner.clone().addScaledVector(dir, r).add(new THREE.Vector3(0, droop * r, 0));
    const nn = dir.clone().multiplyScalar(0.55).add(new THREE.Vector3(0, 0.8, 0)).normalize();
    const base = pos.length / 3;
    if (simple) {   // one quad
      for (const [c, hw, u] of [[inner, w * 0.22, 0], [outer, w * 0.45, 1]]) {
        for (const sd of [-1, 1]) {
          const q = c.clone().addScaledVector(side, sd * hw);
          pos.push(q.x, q.y, q.z); nrm.push(nn.x, nn.y, nn.z); uv.push(u, sd < 0 ? 0.02 : 0.98); col.push(ao, ao, ao);
        }
      }
      idx.push(base, base + 1, base + 3, base, base + 3, base + 2);
      return;
    }
    // two segments: the spray arches a little before it droops
    const rows = [[inner, w * 0.22, 0, ao * 0.7], [mid, w * 0.5, 0.5, ao * 0.9], [outer, w * 0.42, 1, ao]];
    for (const [c, hw, u, a2] of rows) {
      for (const sd of [-1, 1]) {
        const q = c.clone().addScaledVector(side, sd * hw);
        pos.push(q.x, q.y, q.z); nrm.push(nn.x, nn.y, nn.z); uv.push(u, sd < 0 ? 0.02 : 0.98); col.push(a2, a2, a2);
      }
    }
    idx.push(base, base + 1, base + 3, base, base + 3, base + 2, base + 2, base + 3, base + 5, base + 2, base + 5, base + 4);
  };
  for (let k = 0; k < whorls; k++) {
    const t = k / whorls;
    const y = height * (0.14 + t * 0.8);
    const r = radius * (1 - t) ** 0.95 + 0.4;
    const n = Math.max(5, Math.round(10 - t * 5));
    const ao = 0.5 + 0.5 * t;
    for (let j = 0; j < n; j++) spray(y, r, (j / n) * Math.PI * 2 + rng() * 0.6 + k * 0.7, -0.38 - rng() * 0.25, 1, ao + 0.08);
    // second, shorter layer halfway to the next whorl, turned by half a spray
    const y2 = y + height * 0.4 / whorls, r2 = r * 0.82;
    if (layer2) for (let j = 0; j < n - 2; j++) spray(y2, r2, ((j + 0.5) / (n - 2)) * Math.PI * 2 + rng() * 0.5 + k * 0.7, -0.3 - rng() * 0.25, 0.9, ao, true);
  }
  const g = cardGeometry(pos, nrm, uv, col, idx);
  // inner fill: dark cards hugging the trunk (cheap depth), and a tip
  if (!layer2) return g;
  const fill = crownCards(rng, [0, height * 0.36, 0], [radius * 0.36, height * 0.26, radius * 0.36], Math.round(whorls * 1.2), 1.4, { ao: 0.5 });
  return mergeGeometries([g, fill]);
}

// Palm fronds: bent strips hanging from the crown.
function palmFronds(rng, top, count) {
  const pos = [], nrm = [], uv = [], col = [], idx = [];
  for (let k = 0; k < count; k++) {
    // two tiers: young fronds rise steeply from the crown, older ones arch out and hang down
    const upper = k % 3 === 0;
    const a = (k / count) * Math.PI * 2 + rng() * 0.5;
    const dir = new THREE.Vector3(Math.cos(a), 0, Math.sin(a));
    const side = new THREE.Vector3(-dir.z, 0, dir.x);
    const len = (upper ? 4.0 : 5.8) + rng() * 1.4;
    const lift = upper ? 2.4 + rng() * 0.8 : 0.9 + rng() * 0.6;
    const droop = upper ? 1.8 : 5.2 + rng() * 1.6;
    const segs = 7;
    const base = pos.length / 3;
    const twist = (rng() - 0.5) * 0.5;
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const p = new THREE.Vector3(...top).addScaledVector(dir, t * len * (upper ? 0.8 : 1)).add(new THREE.Vector3(0, lift * Math.sin(t * Math.PI * 0.55) - t * t * droop, 0));
      // leaflets: narrow at the stalk, widest past the middle, a ragged point at the tip
      const w = (t < 0.12 ? t / 0.12 * 0.4 : 1.2 * Math.sin(Math.min(1, (t - 0.12) / 0.88 * 1.1 + 0.15) * Math.PI) + 0.08) * (upper ? 0.8 : 1);
      const n = new THREE.Vector3(0, 1, 0).addScaledVector(dir, 0.25).normalize();
      // V-fold along the rachis, a slight twist towards the tip
      const fold = 0.45 + t * 0.2;
      for (const sd of [-1, 1]) {
        const q = p.clone().addScaledVector(side, sd * w * Math.cos(twist * t)).add(new THREE.Vector3(0, -w * fold + sd * w * Math.sin(twist * t) * 0.6, 0));
        pos.push(q.x, q.y, q.z); nrm.push(n.x, n.y, n.z); uv.push(t, sd < 0 ? 0 : 1);
        const ao = upper ? 1.0 : 0.75 + t * 0.2;
        col.push(ao, ao, ao);
      }
      if (i < segs) { const b = base + i * 2; idx.push(b, b + 1, b + 3, b, b + 3, b + 2); }
    }
  }
  return cardGeometry(pos, nrm, uv, col, idx);
}

// Saguaro-style cactus with ribs.
// Saguaro: a ribbed trunk and arms swept along smooth curves (sideways out of the trunk, then bending up),
// each closing in a rounded dome. Grooves between the ribs are darker (vertex colour multiplies the tint).
function ribbedTube(points, r0, r1, ribs = 12, segs = 44, rings = 22) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
  const frames = curve.computeFrenetFrames(rings, false);
  const pos = [], col = [], uv = [], idx = [];
  const P = new THREE.Vector3(), D = new THREE.Vector3();
  for (let i = 0; i <= rings; i++) {
    const t = i / rings;
    curve.getPointAt(t, P);
    const N = frames.normals[i], B = frames.binormals[i];
    let r = r0 + (r1 - r0) * t;
    if (t > 0.8) r *= Math.pow(Math.max(0, 1 - ((t - 0.8) / 0.2) ** 2), 0.42);   // rounded dome
    for (let j = 0; j <= segs; j++) {
      const a = (j / segs) * Math.PI * 2;
      const rib = Math.cos(a * ribs);
      const rr = r * (1 + 0.075 * Math.sign(rib) * Math.pow(Math.abs(rib), 0.6));
      D.copy(N).multiplyScalar(Math.cos(a)).addScaledVector(B, Math.sin(a));
      pos.push(P.x + D.x * rr, P.y + D.y * rr, P.z + D.z * rr);
      const sh = 0.72 + 0.33 * (rib * 0.5 + 0.5) + (t > 0.9 ? 0.08 : 0);
      col.push(sh, sh, sh * 0.95);
      uv.push(j / segs, t);
    }
  }
  for (let i = 0; i < rings; i++) for (let j = 0; j < segs; j++) {
    const a = i * (segs + 1) + j, b = a + segs + 1;
    idx.push(a, b, a + 1, b, b + 1, a + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g.toNonIndexed();
}
function cactusGeometry() {
  return mergeGeometries([
    ribbedTube([[0, -0.3, 0], [0.02, 1.8, 0], [-0.03, 3.8, 0], [0, 5.6, 0]], 0.42, 0.37, 14, 48, 34),
    ribbedTube([[0.2, 1.9, 0], [0.8, 2.0, 0], [1.2, 2.45, 0], [1.3, 3.4, 0], [1.28, 4.15, 0]], 0.27, 0.25),
    ribbedTube([[-0.2, 2.8, 0.05], [-0.75, 2.9, 0.1], [-1.05, 3.35, 0.12], [-1.1, 4.45, 0.1]], 0.25, 0.23),
    ribbedTube([[0.03, 3.6, 0.2], [0.1, 3.7, 0.65], [0.13, 4.05, 0.88], [0.13, 4.7, 0.9]], 0.2, 0.19, 10, 36, 16),
  ]);
}

// Smooth, noisy boulder.
export function rockGeometry(seed = 1) {
  const g = new THREE.IcosahedronGeometry(1, 3);
  const pos = g.attributes.position;
  const uv = g.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const n = fbm2(x * 1.3 + seed, z * 1.3 + y * 0.7, seed, 4);
    const r = 0.75 + n * 0.55;
    pos.setXYZ(i, x * r * 1.25, Math.max(-0.25, y * r * 0.8), z * r);
    uv.setXY(i, (Math.atan2(z, x) / Math.PI + 1) * 1.5, y * 1.2);
  }
  g.computeVertexNormals();
  g.translate(0, 0.35, 0);
  return g;
}

// ---------- materials ----------
function withWind(mat, strength, key) {
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uWind = wind;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uWind;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec3 iw = (instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        #else
          vec3 iw = vec3(0.0);
        #endif
        float sway = sin(uWind * 1.7 + iw.x * 0.11 + iw.z * 0.07) * 0.6 + sin(uWind * 3.1 + iw.z * 0.23 + position.y) * 0.4;
        transformed.xz += vec2(sway, sway * 0.6) * ${strength.toFixed(3)} * max(0.0, position.y - 0.5);`);
    // foliage cards carry normals pointing out of the crown; light both faces with them instead of flipping
    // the back face (which turned every card seen from behind into a black patch)
    sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('normal *= faceDirection;', ''));
  };
  mat.customProgramCacheKey = () => key;
  return mat;
}

// Snow lying on whatever faces up (needle tiers, crown tops, rock tops). Chains onto an existing onBeforeCompile.
function withSnow(mat, amount = 0.85) {
  const prev = mat.onBeforeCompile;
  const prevKey = mat.customProgramCacheKey;
  mat.onBeforeCompile = (sh, r) => {
    if (prev) prev(sh, r);
    sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      {
        vec3 wn = inverseTransformDirection(normal, viewMatrix);
        #ifdef USE_MAP
          vec2 sp = floor(vMapUv * 7.0);
        #else
          vec2 sp = vec2(0.0);
        #endif
        float h = fract(sin(dot(sp, vec2(12.9898, 78.233))) * 43758.5453);
        float patchy = smoothstep(0.25, 0.75, h);
        float cover = smoothstep(0.5, 0.95, abs(wn.y)) * patchy * ${amount.toFixed(2)};
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.86, 0.9, 0.97), cover);
      }`);
  };
  mat.customProgramCacheKey = () => (prevKey ? prevKey.call(mat) : '') + '|snow' + amount;
  return mat;
}

// ---------- plants and rocks modelled in Blender (tools/blender/nature.py) ----------
const BARK = { oak: 'oak', poplar: 'oak', birch: 'birch', fir: 'pine', pine: 'pine', palm: 'palm', bush: 'oak', shrub: 'oak' };
const LEAF_LIGHT = new THREE.Color(1.45, 1.45, 1.35);
const natureMats = new Map();
const natureMat = (key, make) => { if (!natureMats.has(key)) { const m = make(); m.userData.shared = true; natureMats.set(key, m); } return natureMats.get(key); };
const leafTextures = () => { const m = Object.values(getModel('nature').parts).find((o) => o.material.name === 'laub').material; return { map: m.map, alphaMap: m.emissiveMap }; };
// Alpha-tested leaves lose their thin tips in the smaller mip levels: strengthen the alpha with the distance.
function keepLeaves(mat, strength = 0.3) {
  const prev = mat.onBeforeCompile;
  mat.onBeforeCompile = (sh, r) => {
    if (prev) prev(sh, r);
    sh.fragmentShader = sh.fragmentShader.replace('#include <alphamap_fragment>', `#include <alphamap_fragment>
      { vec2 lx = dFdx(vAlphaMapUv) * vec2(1536.0, 1024.0), ly = dFdy(vAlphaMapUv) * vec2(1536.0, 1024.0); diffuseColor.a *= 1.0 + ${strength.toFixed(2)} * max(0.0, 0.5 * log2(max(dot(lx, lx), dot(ly, ly)) + 1e-6)); }`);
  };
  return mat;
}
export function treeVariants(kind, quality = 'high') {
  const m = getModel('nature');
  if (!m || (quality !== 'high' && kind !== 'rock')) return 1;
  let n = 0;
  while (['blatt', 'koerper', 'stein'].some((p) => m.parts[kind + n + '_' + p])) n++;
  return Math.max(1, n);
}
function naturePrototype(kind, variant, renderer, quality, snow) {
  const model = getModel('nature');
  if (!model) return null;
  const P = (n) => model.parts[kind + variant + '_' + n]?.geometry, sn = snow ? 'snow' : '', parts = [];
  if (P('stein')) {
    const t = rockTextureFor(renderer);
    const m = new THREE.MeshStandardMaterial({ map: t.map, normalMap: t.normalMap, roughness: 0.92, vertexColors: true });
    return [{ geometry: P('stein'), material: snow ? withSnow(m, 0.75) : m, tint: true }];
  }
  if (P('koerper')) return [{ geometry: P('koerper'), material: natureMat('kaktus', () => new THREE.MeshStandardMaterial({ roughness: 0.75, vertexColors: true })), tint: true }];
  if (!P('blatt')) return null;
  if (P('holz') && !(quality === 'low' && (kind === 'bush' || kind === 'shrub'))) {
    parts.push({ geometry: P('holz'), far: P('holzF'), material: natureMat('rinde' + BARK[kind], () => { const t = barkTexture(renderer, BARK[kind]); return new THREE.MeshStandardMaterial({ map: t.map, normalMap: t.normalMap, roughness: 0.95, vertexColors: true }); }) });
  }
  if (P('nuss') && quality !== 'low') parts.push({ geometry: P('nuss'), far: null, material: natureMat('nuss', () => new THREE.MeshStandardMaterial({ color: 0x5b4a2a, roughness: 0.8 })) });
  parts.push({
    geometry: P(quality === 'high' ? 'blatt' : 'blattM'), far: P('blattF'), tint: true,
    material: natureMat('laub' + quality + sn, () => {
      const m = keepLeaves(withWind(new THREE.MeshLambertMaterial({ ...leafTextures(), color: LEAF_LIGHT, alphaTest: 0.4, alphaToCoverage: quality !== 'low', side: THREE.DoubleSide, vertexColors: true }), 0.025, 'laubModell'));
      return snow ? withSnow(m, 0.7) : m;
    }),
  });
  return parts;
}

const protoCache = new Map();
// Returns [{ geometry, material, tint }] – tint: whether the instance colour applies.
export function treePrototype(kind, renderer, quality, snow = false, variant = 0) {
  const key = kind + variant + quality + (snow ? 'snow' : '') + (getModel('nature') ? 'm' : '');
  if (protoCache.has(key)) return protoCache.get(key);
  const made = naturePrototype(kind, variant, renderer, quality, snow);
  if (made) { protoCache.set(key, made); return made; }
  const rng = mulberry32(kind.length * 31 + 7);
  const parts = [];
  const leafMat = (tex, k) => withWind(new THREE.MeshLambertMaterial({
    map: foliageTexture(renderer, tex), color: 0xb0b0b0, alphaTest: 0.4, alphaToCoverage: quality !== 'low', side: THREE.DoubleSide, vertexColors: true,
  }), k === 'grass' ? 0.12 : 0.025, 'leaf' + k);
  const bark = (k) => { const t = barkTexture(renderer, k); return new THREE.MeshStandardMaterial({ map: t.map, normalMap: t.normalMap, roughness: 0.95 }); };
  const cardsScale = quality === 'low' ? 0.55 : quality === 'medium' ? 0.75 : 1;
  switch (kind) {
    case 'oak': {
      const trunk = [branch([0, -0.3, 0], [0.1, 4.2, 0], 0.38, 0.2, 9)];
      for (let b = 0; b < 5; b++) {
        const a = (b / 5) * Math.PI * 2 + rng();
        trunk.push(branch([0.05, 2.6 + b * 0.3, 0], [Math.cos(a) * 2.2, 4.6 + rng() * 1.2, Math.sin(a) * 2.2], 0.16, 0.05, 6, [0, 0.6, 0]));
      }
      parts.push({ geometry: mergeGeometries(trunk), material: bark('oak') });
      // crown out of a few overlapping clusters: a lumpy, irregular silhouette instead of one ball
      const clusters = [[0, 5.6, 0, 2.6, 2.2], [1.7, 5.0, 0.6, 1.8, 1.5], [-1.5, 5.2, -0.9, 1.9, 1.6], [0.4, 4.8, -1.8, 1.7, 1.4], [-0.6, 4.7, 1.7, 1.7, 1.4], [0.2, 6.9, 0.3, 1.7, 1.2]];
      const total = Math.round(270 * cardsScale);
      parts.push({ geometry: mergeGeometries(clusters.map(([x, y, z, rh, rv], k) => crownCards(rng, [x, y, z], [rh, rv, rh], Math.round(total * (k === 0 ? 0.3 : 0.14)), 1.25))), material: leafMat('broad', 'oak'), tint: true });
      break;
    }
    case 'birch': case 'poplar': {
      // tall narrow column: a straight trunk with steep branches, the crown dense from low down to the tip
      const pb = [branch([0, -0.3, 0], [0, 12.5, 0], 0.3, 0.06, 8)];
      for (let b = 0; b < 7; b++) {
        const a = b * 2.4, y = 2.2 + b * 1.25;
        pb.push(branch([0, y, 0], [Math.cos(a) * 0.9, y + 2.6, Math.sin(a) * 0.9], 0.08, 0.03, 5));
      }
      parts.push({ geometry: mergeGeometries(pb), material: bark('oak') });
      parts.push({ geometry: mergeGeometries([
        crownCards(rng, [0, 7.4, 0], [1.55, 5.4, 1.55], Math.round(200 * cardsScale), 1.15),
        crownCards(rng, [0, 7.0, 0], [0.9, 4.6, 0.9], Math.round(60 * cardsScale), 1.3, { ao: 0.7 }),
      ]), material: leafMat('broad', 'poplar'), tint: true });
      break;
    }
    case 'pine': case 'fir': {
      const h = kind === 'fir' ? 11 : 13;
      parts.push({ geometry: branch([0, -0.3, 0], [0, h * 0.9, 0], 0.24, 0.035, 7), material: bark("pine") });   // ends inside the leader, no bare stick above the crown
      parts.push({ geometry: coniferCards(rng, h, kind === 'fir' ? 3.4 : 2.9, Math.round((kind === 'fir' ? 15 : 12) * (quality === 'low' ? 0.6 : quality === 'medium' ? 0.8 : 1)), quality === 'high'), material: leafMat('needle', kind), tint: true });
      break;
    }
    case 'palm': {
      parts.push({ geometry: branch([0, -0.3, 0], [0.9, 8.2, 0], 0.26, 0.19, 8, [0.6, 0, 0]), material: bark('palm') });
      parts.push({ geometry: palmFronds(rng, [1.0, 8.3, 0], quality === 'low' ? 14 : 24), material: leafMat('palm', 'palm'), tint: true });
      // crown shaft and a cluster of coconuts under the fronds
      const nuts = [];
      for (let k = 0; k < 5; k++) { const a = k * 1.3; nuts.push(new THREE.SphereGeometry(0.17, 7, 5).translate(1.0 + Math.cos(a) * 0.24, 7.95 - (k % 2) * 0.15, Math.sin(a) * 0.24)); }
      nuts.push(new THREE.CylinderGeometry(0.2, 0.25, 0.7, 8).translate(0.97, 8.05, 0));
      parts.push({ geometry: mergeGeometries(nuts), material: new THREE.MeshStandardMaterial({ color: 0x5b4a2a, roughness: 0.8 }) });
      break;
    }
    case 'bush': {
      parts.push({ geometry: crownCards(rng, [0, 0.9, 0], [1.6, 1.0, 1.6], Math.round(40 * cardsScale), 1.2), material: leafMat('broad', 'bush'), tint: true });
      break;
    }
    case 'shrub': {
      parts.push({ geometry: crownCards(rng, [0, 0.6, 0], [1.1, 0.6, 1.1], Math.round(24 * cardsScale), 1.0), material: leafMat('dry', 'shrub'), tint: true });
      break;
    }
    case 'cactus': {
      parts.push({ geometry: cactusGeometry(), material: new THREE.MeshStandardMaterial({ color: 0x5f8442, roughness: 0.75, vertexColors: true }), tint: true });
      break;
    }
    case 'rock': default: {
      const t = rockTextureFor(renderer);
      parts.push({ geometry: rockGeometry(3), material: new THREE.MeshStandardMaterial({ map: t.map, normalMap: t.normalMap, roughness: 0.92 }), tint: true });
      break;
    }
  }
  for (const p of parts) {
    p.geometry.userData.shared = true;
    if (snow) withSnow(p.material, kind === 'rock' ? 0.75 : 0.7);
  }
  protoCache.set(key, parts);
  return parts;
}
let rockTheme = null;
export function setRockTheme(theme) { rockTheme = theme; protoCache.forEach((v, k) => { if (k.startsWith('rock')) protoCache.delete(k); }); }
const rockTextureFor = (renderer) => rockTexture(renderer, rockTheme || { id: 'meadow' });

// ---------- grass clumps along the road ----------
const GRASS_BLOCK = 100;
export function buildGrass(track, terrain, theme, quality, hw, verge, blocked = () => false) {
  if (quality === 'low' || theme.city) return null;   // the city has paved sidewalks instead
  const group = new THREE.Group();
  const rng = mulberry32(terrain.seed * 13 + 1);
  // clump: 3 crossed quads with upward normals (lit like the ground)
  const pos = [], nrm = [], uv = [], idx = [];
  const modelled = !!getModel('nature');   // tuft rendered from single blades: sixth cell of the foliage texture (3 x 2)
  const U = (u) => (modelled ? (2.05 + u * 0.9) / 3 : u), V = (v) => (modelled ? 1 - (1.062 + v * 0.9) / 2 : v), top = modelled ? 0.55 : 0.42;
  for (let k = 0; k < 3; k++) {
    const a = (k / 3) * Math.PI;
    const dx = Math.cos(a) * 0.4, dz = Math.sin(a) * 0.4;
    const b = pos.length / 3;
    pos.push(-dx, 0, -dz, dx, 0, dz, dx, top, dz, -dx, top, -dz);
    for (let m = 0; m < 4; m++) nrm.push(0, 1, 0);
    uv.push(U(0), V(0), U(1), V(0), U(1), V(1), U(0), V(1));
    idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  const mat = new THREE.MeshLambertMaterial({ ...(modelled ? leafTextures() : { map: foliageTexture(null, 'grass') }), alphaTest: 0.4, alphaToCoverage: true, side: THREE.DoubleSide });
  const fadeFar = quality === 'high' ? 150 : 95;
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uWind = wind;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uWind;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vec3 iw = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        float fade = 1.0 - smoothstep(${(fadeFar * 0.6).toFixed(1)}, ${fadeFar.toFixed(1)}, distance(iw, cameraPosition));
        transformed *= fade;
        float sway = sin(uWind * 2.3 + iw.x * 0.35 + iw.z * 0.25) * 0.09 + sin(uWind * 4.1 + iw.z * 0.6) * 0.04;
        float bend = position.y / ${top.toFixed(2)};
        transformed.x += sway * bend; transformed.z += sway * 0.5 * bend;`);
  };
  if (modelled) { keepLeaves(mat, 0.12); mat.color.setScalar(1.45); }
  mat.customProgramCacheKey = () => 'grass' + fadeFar + modelled;
  const sandy = !!theme.mesas, snowy = !!theme.snow;
  // desert: dry tufts; snow: a few straw-coloured stalks poking out of the snow
  const tints = theme.tufts || (sandy ? [0xb89a5a, 0xa08850, 0xc8ab6a] : snowy ? [0x7a6a48, 0x8a7854, 0x6a5e44] : theme.grass);
  const perMetre = (quality === 'high' ? 24 : 11) * (sandy ? 0.2 : snowy ? 0.12 : 1);
  const blocks = [];
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), sc = new THREE.Vector3(), p = new THREE.Vector3(), w = {}, col = new THREE.Color();
  for (let s0 = 0; s0 < track.length; s0 += GRASS_BLOCK) {
    const items = [];
    const n = Math.round(GRASS_BLOCK * perMetre);
    for (let k = 0; k < n; k++) {
      const s = s0 + rng() * GRASS_BLOCK;
      const side = rng() < 0.5 ? -1 : 1;
      if (terrain.water && side === terrain.water.side && rng() < 0.7) continue;
      // dense near the verge, thinner further out
      const d = verge * 0.6 + Math.pow(rng(), 2.6) * 18;
      const lat = terrain.clampLateral(Math.round(s / track.step), side * (hw + d));
      if (Math.abs(lat) < hw + 0.9 || blocked(s, lat)) continue;
      items.push({ s, lat });
    }
    if (!items.length) continue;
    const mesh = new THREE.InstancedMesh(geo, mat, items.length);
    items.forEach((it, k) => {
      track.toWorld(it.s, it.lat, w);
      p.set(w.x, terrain.height(it.s, it.lat) - 0.04, w.z);
      e.set(0, rng() * Math.PI, 0); q.setFromEuler(e);
      const sz = 0.7 + rng() * 0.8;
      sc.set(sz, sz * (0.7 + rng() * 0.7), sz);
      m4.compose(p, q, sc);
      mesh.setMatrixAt(k, m4);
      col.set(tints[Math.floor(rng() * tints.length)]).multiplyScalar(1.9 + rng() * 0.5);
      mesh.setColorAt(k, col);
    });
    mesh.computeBoundingSphere();
    mesh.receiveShadow = true;
    mesh.userData.s = s0 + GRASS_BLOCK / 2;
    blocks.push(mesh);
    group.add(mesh);
  }
  geo.userData.shared = false;
  const range = fadeFar + GRASS_BLOCK;
  return {
    group,
    update(playerS) { for (const b of blocks) b.visible = Math.abs(b.userData.s - playerS) < range; },
  };
}
