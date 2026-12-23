// Trees, rocks, houses, fences, guard rails, poles, signs and start/finish gantries.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { mulberry32, randRange, pick } from '../core/rng.js';
import { fbm2 } from '../core/noise.js';
import { VERGE } from './road.js';
import { getModel } from './assets.js';
import { signTexture, bannerTexture, houseWallTexture, roofTexture, facadeTexture, shopTexture, SHOP_VARIANTS, FACADE_STYLES, highwaySignTexture, pavingTexture, wornPaintTexture, crossingSignTexture } from './textures.js';
import { planBuildings, buildBuildings, buildStreetFurniture, roofUnits } from './buildings.js';
import { treePrototype, treeVariants, buildGrass, setRockTheme } from './vegetation.js';

const BLOCK = 512; // metres per instancing block (for frustum culling)

// Desert rock: a unit butte (radius ~1, height 1) — a scree skirt, then stepped cliff bands with ledges and
// a flat cap, coloured in red/orange sandstone strata. Flat shaded so every facet reads as broken rock.
const STRATA = [0xa8482a, 0xc46a3c, 0x93401f, 0xd38a52, 0xb65a32, 0x8a3a1e, 0xcf7d45];
function butteGeometry(rng, mesa) {
  const N = 22;
  let base = Array.from({ length: N }, () => 0.7 + rng() * 0.45);
  base = base.map((v, i) => (v * 2 + base[(i + 1) % N] + base[(i + N - 1) % N]) / 4);
  const top = mesa ? 0.9 : 0.62;
  // [height, radius scale, jitter]
  const levels = [[-0.06, 1.75, 0.12], [0.06, 1.38, 0.1], [0.15, 1.08, 0.05], [0.17, 1.0, 0.03], [0.38, 0.98, 0.04], [0.41, 0.9, 0.02],
    [0.44, 0.88, 0.03], [0.66, 0.86 - (1 - top) * 0.25, 0.04], [0.69, 0.78 - (1 - top) * 0.3, 0.02], [0.72, 0.76 - (1 - top) * 0.35, 0.03], [0.96, top * 0.82, 0.04], [1.0, top * 0.8, 0.02]];
  const rings = levels.map(([y, r, j]) => base.map((b, i) => {
    const a = (i / N) * Math.PI * 2, rr = b * r * (1 + (rng() - 0.5) * j * 2);
    return [Math.cos(a) * rr, y + (rng() - 0.5) * 0.012, Math.sin(a) * rr];
  }));
  const pos = [], col = [], nrm = [];
  const C = new THREE.Color();
  const shade = (y, k) => {
    if (y < 0.16) { C.setHex(0xc9946a).multiplyScalar(0.9 + rng() * 0.15); return C; }    // scree
    const band = Math.floor(y * 16 + Math.sin(k * 0.7) * 0.6);
    C.setHex(STRATA[((band % STRATA.length) + STRATA.length) % STRATA.length]).multiplyScalar(0.88 + rng() * 0.2);
    return C;
  };
  // one normal per quad (from its diagonals): broken rock faces without a zigzag seam through every facet
  const d1 = new THREE.Vector3(), d2 = new THREE.Vector3(), qn = new THREE.Vector3();
  for (let l = 0; l < rings.length - 1; l++) {
    const A = rings[l], B = rings[l + 1];
    for (let i = 0; i < N; i++) {
      const j = (i + 1) % N;
      d1.set(B[j][0] - A[i][0], B[j][1] - A[i][1], B[j][2] - A[i][2]);
      d2.set(B[i][0] - A[j][0], B[i][1] - A[j][1], B[i][2] - A[j][2]);
      qn.crossVectors(d2, d1).normalize();
      const c = shade((A[i][1] + B[j][1]) / 2, i);
      for (const v of [A[i], B[i], B[j], A[i], B[j], A[j]]) { pos.push(...v); col.push(c.r, c.g, c.b); nrm.push(qn.x, qn.y, qn.z); }
    }
  }
  const T = rings[rings.length - 1], cy = T.reduce((a, v) => a + v[1], 0) / N;
  const ccap = [0, cy + 0.005, 0];
  for (let i = 0; i < N; i++) { const j = (i + 1) % N; const c = C.setHex(0xb8693c); for (const v of [ccap, T[j], T[i]]) { pos.push(...v); col.push(c.r, c.g, c.b); nrm.push(0, 1, 0); } }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3));
  return g;
}
function buildButtes(group, track, terrain, quality, rng, finishS) {
  const protos = [butteGeometry(rng, true), butteGeometry(rng, false), butteGeometry(rng, true)];
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0 });
  const pts = [];
  const tmp = {}, w = {};
  for (let s = 0; s <= track.length; s += 15) { track.sample(s, tmp); pts.push(tmp.x, tmp.z); }
  const roadDist = (x, z) => { let m = Infinity; for (let k = 0; k < pts.length; k += 2) { const dx = pts[k] - x, dz = pts[k + 1] - z; m = Math.min(m, dx * dx + dz * dz); } return Math.sqrt(m); };
  const placed = [[], [], []];
  const step = quality === 'low' ? 320 : 200;
  for (let s = 60; s < track.length; s += step * (0.7 + rng() * 0.6)) {
    const side = rng() < 0.5 ? -1 : 1;
    const lat = side * (150 + rng() * 220);
    const far = (Math.abs(lat) - 150) / 220;
    const R = 22 + rng() * 30 + far * 25, H = 30 + rng() * 40 + far * 55;
    track.toWorld(s, lat, w);
    if (roadDist(w.x, w.z) < R * 1.75 + 45) continue;
    if (placed.some((L) => L.some((p) => Math.hypot(p.x - w.x, p.z - w.z) < (p.R + R) * 1.5))) continue;
    const y = terrain.height(s, lat) - 2;
    const k = Math.floor(rng() * 3);
    placed[k].push({ x: w.x, y, z: w.z, R, H, rot: rng() * Math.PI * 2 });
  }
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), p = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  placed.forEach((L, k) => {
    if (!L.length) return;
    const im = new THREE.InstancedMesh(protos[k], mat, L.length);
    L.forEach((b, i) => { m4.compose(p.set(b.x, b.y, b.z), q.setFromAxisAngle(up, b.rot), sc.set(b.R, b.H, b.R)); im.setMatrixAt(i, m4); });
    im.computeBoundingSphere();
    im.receiveShadow = quality === 'high';
    group.add(im);
  });
}

// Square box truss from a to b (w wide): four chords plus zigzag braces on every face.
function trussGeo(a, b, w) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b);
  const dir = B.clone().sub(A), len = dir.length(); dir.normalize();
  const u = new THREE.Vector3().crossVectors(dir, Math.abs(dir.y) > 0.9 ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(0, 1, 0)).normalize();
  const v = new THREE.Vector3().crossVectors(dir, u).normalize();
  const up = new THREE.Vector3(0, 1, 0);
  const tube = (p, q, r) => {
    const d = q.clone().sub(p), L = d.length();
    return new THREE.CylinderGeometry(r, r, L, 6, 1, true).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(up, d.normalize())).translate((p.x + q.x) / 2, (p.y + q.y) / 2, (p.z + q.z) / 2);
  };
  const h = w / 2, corners = [[h, h], [-h, h], [-h, -h], [h, -h]];
  const at = (t, c) => A.clone().addScaledVector(dir, t).addScaledVector(u, c[0]).addScaledVector(v, c[1]);
  const out = corners.map((c) => tube(at(0, c), at(len, c), 0.035));
  const n = Math.max(1, Math.round(len / w));
  for (let f = 0; f < 4; f++) {
    const c0 = corners[f], c1 = corners[(f + 1) % 4];
    for (let k = 0; k < n; k++) {
      const t0 = (k / n) * len, t1 = ((k + 1) / n) * len;
      out.push(k % 2 ? tube(at(t0, c0), at(t1, c1), 0.016) : tube(at(t0, c1), at(t1, c0), 0.016));
    }
  }
  return out;
}

function paint(geo, color) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  const c = new THREE.Color(color);
  const n = g.attributes.position.count;
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  if (g.attributes.uv) g.deleteAttribute('uv');
  return g;
}
const at = (geo, x, y, z, sx = 1, sy = 1, sz = 1, rx = 0, rz = 0) => {
  geo.scale(sx, sy, sz); if (rx) geo.rotateX(rx); if (rz) geo.rotateZ(rz); geo.translate(x, y, z); return geo;
};
function jitter(geo, amt, seed) {
  const rng = mulberry32(seed);
  const p = geo.attributes.position;
  const map = new Map();
  for (let i = 0; i < p.count; i++) {
    const key = `${p.getX(i).toFixed(3)},${p.getY(i).toFixed(3)},${p.getZ(i).toFixed(3)}`;
    if (!map.has(key)) map.set(key, [(rng() - 0.5) * amt, (rng() - 0.5) * amt, (rng() - 0.5) * amt]);
    const d = map.get(key);
    p.setXYZ(i, p.getX(i) + d[0], p.getY(i) + d[1], p.getZ(i) + d[2]);
  }
  return geo;
}

// Two-storey house, 8 m wide, 6 m deep, walls from -0.5 to 5.5 m, a 37° gable roof with overhang.
// Wall uvs follow houseWallTexture's layout (front with the door, sides with windows, gables plain).
function houseGeometries() {
  const W = 8, D = 6, H = 6, y0 = -0.5, TW = 512 / 32, TH = 192 / 32;   // texture: 16 m x 6 m
  const body = new THREE.BoxGeometry(W, H, D).translate(0, y0 + H / 2, 0);
  const uv = body.attributes.uv;
  // faces +x, -x (sides), +y, -y, +z, -z (front/back)
  for (let f = 0; f < 6; f++) for (let v = 0; v < 4; v++) {
    const i = f * 4 + v, u0 = uv.getX(i), v0 = uv.getY(i);
    if (f < 2) uv.setXY(i, (8 + u0 * 6) / TW, v0);
    else if (f < 4) uv.setXY(i, 15 / TW, 0.5);
    else uv.setXY(i, (u0 * 8) / TW, v0);
  }
  // gables: plain plaster triangles front and back
  const rise = 3, top = y0 + H;
  const gable = new THREE.BufferGeometry();
  const gp = [], gu = [];
  for (const z of [D / 2, -D / 2]) {
    const tri = z > 0 ? [[-W / 2, top], [W / 2, top], [0, top + rise]] : [[W / 2, top], [-W / 2, top], [0, top + rise]];
    for (const [x, y] of tri) { gp.push(x, y, z); gu.push((14.5 + x / W) / TW, 0.5 + (y - top) / (TH * 3)); }
  }
  gable.setAttribute('position', new THREE.Float32BufferAttribute(gp, 3));
  gable.setAttribute('uv', new THREE.Float32BufferAttribute(gu, 2));
  gable.computeVertexNormals();
  const bodyAll = mergeGeometries([body.toNonIndexed(), gable]);
  // roof: two slabs with eaves overhang, a ridge cap and a chimney (roof material, uv in metres / 3)
  const ang = Math.atan2(rise, W / 2), slope = Math.hypot(rise, W / 2) + 0.55;
  const slab = (sx) => {
    const g = new THREE.BoxGeometry(slope, 0.16, D + 0.8);
    const u2 = g.attributes.uv;
    for (let k = 0; k < u2.count; k++) u2.setXY(k, u2.getX(k) * slope / 3, u2.getY(k) * (D + 0.8) / 3);
    g.translate(-sx * slope / 2, 0, 0).rotateZ(sx * ang).translate(0, top + rise + 0.1, 0);
    return g.toNonIndexed();
  };
  const ridge = new THREE.CylinderGeometry(0.16, 0.16, D + 0.8, 8).rotateX(Math.PI / 2).translate(0, top + rise + 0.12, 0).toNonIndexed();
  const chimney = new THREE.BoxGeometry(0.7, 2.2, 0.7).translate(2, top + 2.4, 1).toNonIndexed();
  const cap = new THREE.BoxGeometry(0.9, 0.12, 0.9).translate(2, top + 3.55, 1).toNonIndexed();
  return { body: bodyAll, roof: mergeGeometries([slab(1), slab(-1), ridge, chimney, cap]) };
}

export function buildScenery(track, theme, terrain, roadside, renderer, quality, finishS = track.length) {
  const group = new THREE.Group();
  const rng = mulberry32(terrain.seed * 7 + 3);
  const hw = track.halfWidth;
  const density = theme.treeDensity * (quality === 'low' ? 0.45 : quality === 'medium' ? 0.75 : 1);
  const shadows = quality === 'high';
  const w = {}, tmp = {};
  const blocks = Math.ceil(track.length / BLOCK);
  const castTrees = quality === 'high';

  // ---------- trees / rocks ----------
  setRockTheme(theme);
  const variants = {};   // several shapes per kind, picked by the rotation (does not disturb the random sequence)
  const buckets = {}, lod = [], lodRange = BLOCK / 2 + (quality === 'high' ? 140 : quality === 'medium' ? 70 : 20);
  const place = (kind, s, lat, scale, rot, tint, noShadow = false) => {
    const b = Math.floor(s / BLOCK);
    if (taken(s, lat, kind === 'rock' || kind === 'bush' ? 1.5 : 3)) return;
    const v = Math.floor(rot * 997) % (variants[kind] ||= treeVariants(kind, quality));
    const key = kind + v + ':' + b + (noShadow ? ':ns' : '');
    (buckets[key] ||= { kind, v, b, items: [], noShadow }).items.push({ s, lat, scale, rot, tint });
  };
  // modelled buildings are planned first, so that no tree grows through them
  const plan = planBuildings(track, theme, terrain, roadside, finishS);
  const taken = (s, lat, r) => plan && plan.some((o) => Math.abs(o.s - s) < o.halfS + r && Math.abs(o.lat - lat) < o.halfLat + r);
  for (let s = 20; s < track.length; s += 6 / density) {
    for (const side of [-1, 1]) {
      if (terrain.water && side === terrain.water.side) {
        if (rng() > 0.15) continue;
      }
      const cluster = fbm2(s * 0.01, side * 10, terrain.seed + 5, 2);
      if (rng() > cluster * 1.6) continue;
      const near = rng() < 0.5;
      const d = near ? randRange(rng, 8.5, 30) : randRange(rng, 30, 160);
      const lat = terrain.clampLateral(Math.round(s / track.step), side * (hw + VERGE + d));
      if (Math.abs(lat) < hw + 8) continue;
      const kind = pick(rng, theme.trees);
      place(kind, s + randRange(rng, -2, 2), lat, randRange(rng, 0.75, 1.35), rng() * Math.PI * 2, randRange(rng, 0.85, 1.15));
    }
  }
  // forest themes: a dense band of conifers lining the road (a real wall of trees, broken by clearings)
  if ((theme.id === 'forest' || theme.id === 'snow') && quality === 'high') {
    const conifers = theme.trees.filter((k) => k === 'pine' || k === 'fir');
    for (let s = 20; s < track.length; s += 7 / density) {
      for (const side of [-1, 1]) {
        const clearing = fbm2(s * 0.006, side * 7 + 3, terrain.seed + 11, 2);
        if (clearing < 0.42 || rng() > 0.75) continue;
        const d = 10 + Math.pow(rng(), 0.9) * 42;
        const lat = terrain.clampLateral(Math.round(s / track.step), side * (hw + VERGE + d));
        if (Math.abs(lat) < hw + 9) continue;
        place(pick(rng, conifers), s + randRange(rng, -1.5, 1.5), lat, randRange(rng, 0.8, 1.4), rng() * Math.PI * 2, randRange(rng, 0.8, 1.1), true);
      }
    }
  }
  // extra rocks
  for (let s = 30; s < track.length; s += 40) {
    if (rng() > theme.rocks) continue;
    const side = rng() < 0.5 ? -1 : 1;
    const lat = terrain.clampLateral(Math.round(s / track.step), side * (hw + VERGE + randRange(rng, 7, 60)));
    if (Math.abs(lat) < hw + 8) continue;
    place('rock', s, lat, randRange(rng, 0.6, 2.2), rng() * 6, randRange(rng, 0.8, 1.1));
  }
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), sc = new THREE.Vector3(), pos = new THREE.Vector3();
  const col = new THREE.Color();
  for (const key in buckets) {
    const { kind, v, b, items, noShadow } = buckets[key];
    for (const part of treePrototype(kind, renderer, quality, !!theme.snowTrees, v)) {
      const mesh = new THREE.InstancedMesh(part.geometry, part.material, items.length);
      items.forEach((it, k) => {
        track.toWorld(it.s, it.lat, w);
        const y = terrain.height(it.s, it.lat);
        e.set(0, it.rot, 0); q.setFromEuler(e);
        sc.setScalar(it.scale); pos.set(w.x, y - 0.15, w.z);
        if (kind === 'rock') sc.set(it.scale, it.scale * (0.6 + (it.rot % 1) * 0.5), it.scale * (0.8 + ((it.rot * 7) % 1) * 0.4));
        m4.compose(pos, q, sc);
        mesh.setMatrixAt(k, m4);
        if (part.tint) mesh.setColorAt(k, col.setRGB(it.tint * (0.92 + ((it.rot * 3) % 1) * 0.1), it.tint, it.tint * (0.9 + ((it.rot * 5) % 1) * 0.15)));
      });
      mesh.computeBoundingSphere();
      mesh.castShadow = castTrees && !noShadow;
      mesh.receiveShadow = kind === 'rock';
      group.add(mesh);
      if (part.far !== undefined) {   // simpler shape for blocks further away (same positions and tints)
        let far = null;
        if (part.far) {
          far = new THREE.InstancedMesh(part.far, part.material, items.length);
          far.instanceMatrix = mesh.instanceMatrix; far.instanceColor = mesh.instanceColor;
          far.computeBoundingSphere(); far.visible = false;
          group.add(far);
        }
        lod.push({ s: (b + 0.5) * BLOCK, near: mesh, far });
      }
    }
  }

  // ---------- houses ----------
  const houses = plan ? buildBuildings(group, plan, track, theme, terrain, renderer, quality) : null;
  if (theme.houses > 0 && !plan) {
    const { body, roof } = houseGeometries();
    // wall materials per variant (plaster / half-timbered), dark and lit (at night most houses have lights on)
    const wallMats = [0, 1].map((v) => new THREE.MeshStandardMaterial({ map: houseWallTexture(renderer, v), roughness: 0.9 }));
    const litMats = theme.night ? [0, 1].map((v) => new THREE.MeshStandardMaterial({ map: houseWallTexture(renderer, v), roughness: 0.9, emissiveMap: houseWallTexture(renderer, 0, true), emissive: 0xffffff, emissiveIntensity: 1.4 })) : null;
    const roofMat = new THREE.MeshStandardMaterial({ map: roofTexture(renderer), roughness: 0.8, flatShading: true });
    const items = [];
    for (let s = 120; s < track.length - 100; s += randRange(rng, 90, 260)) {
      if (rng() > theme.houses) continue;
      const side = terrain.water && rng() < 0.85 ? -terrain.water.side : (rng() < 0.5 ? -1 : 1);
      const count = rng() < 0.3 ? 3 : 1;
      for (let k = 0; k < count; k++) {
        const ss = s + k * 16;
        const lat = terrain.clampLateral(Math.round(ss / track.step), side * (hw + VERGE + randRange(rng, 14, 45)));
        if (Math.abs(lat) < hw + 12) continue;
        items.push({ s: ss, lat, side });
      }
    }
    if (items.length) {
      items.forEach((it) => { it.lit = !!litMats && rng() < 0.75; it.variant = rng() < 0.35 ? 1 : 0; });
      const roofs = new THREE.InstancedMesh(roof, roofMat, items.length);
      const wallCols = [0xf2e8d5, 0xe8d8b8, 0xf5f5f0, 0xd9c7a7, 0xc9d6df, 0xf0d8c8];
      const roofCols = [0xa33a2a, 0x7a3a2a, 0x4a4a52, 0x8a4a2a];
      const groups = new Map();
      items.forEach((it, k) => {
        track.toWorld(it.s, it.lat, w);
        track.sample(it.s, tmp);
        const y = terrain.height(it.s, it.lat);
        e.set(0, -tmp.heading + (it.side > 0 ? Math.PI / 2 : -Math.PI / 2), 0); q.setFromEuler(e);
        sc.set(randRange(rng, 0.85, 1.15), randRange(rng, 0.92, 1.1), randRange(rng, 0.85, 1.1)); pos.set(w.x, y, w.z);
        const m = new THREE.Matrix4().compose(pos, q, sc);
        roofs.setMatrixAt(k, m); roofs.setColorAt(k, col.set(pick(rng, roofCols)));
        const key = it.variant + (it.lit ? 'l' : 'd');
        if (!groups.has(key)) groups.set(key, { mat: (it.lit ? litMats : wallMats)[it.variant], list: [] });
        groups.get(key).list.push({ m, c: it.variant ? pick(rng, [0xf5f2ea, 0xf0e8d8]) : pick(rng, wallCols) });
      });
      const meshes = [roofs];
      for (const { mat, list } of groups.values()) {
        const im = new THREE.InstancedMesh(body, mat, list.length);
        list.forEach((g, j) => { im.setMatrixAt(j, g.m); im.setColorAt(j, col.set(g.c)); });
        meshes.push(im);
      }
      for (const m of meshes) {
        if (!m) continue;
        m.computeBoundingSphere();
        m.castShadow = shadows; m.receiveShadow = true;
        group.add(m);
      }
    }
  }

  // ---------- guard rails ----------
  const railMat = new THREE.MeshStandardMaterial({ color: 0xc9ced6, metalness: 0.75, roughness: 0.35, side: THREE.DoubleSide });
  const postGeo = new THREE.BoxGeometry(0.12, 0.9, 0.12); postGeo.translate(0, 0.45, 0);
  const posts = [];
  for (const seg of roadside.segments) {
    const p = [], idx = [];
    const lat = seg.side * (hw + 1.4);
    let k = 0;
    for (let s = seg.s0; s <= seg.s1; s += 2) {
      track.toWorld(s, lat, w);
      const y = track.sample(s, tmp).y;
      // W-beam profile: three vertical points (top, middle bump, bottom)
      p.push(w.x, y + 0.82, w.z, w.x - Math.cos(tmp.heading) * seg.side * 0.08, y + 0.66, w.z - Math.sin(tmp.heading) * seg.side * 0.08, w.x, y + 0.5, w.z);
      if (k > 0) { const a = (k - 1) * 3, b = k * 3; idx.push(a, b, a + 1, a + 1, b, b + 1, a + 1, b + 1, a + 2, a + 2, b + 1, b + 2); }
      if (Math.round(s) % 4 === 0) posts.push({ x: w.x, y, z: w.z });
      k++;
    }
    if (k < 2) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    g.setIndex(idx); g.computeVertexNormals();
    const m = new THREE.Mesh(g, railMat);
    m.castShadow = shadows;
    group.add(m);
  }
  if (posts.length) {
    const pm = new THREE.InstancedMesh(postGeo, new THREE.MeshLambertMaterial({ color: 0x8a8f96 }), posts.length);
    posts.forEach((pp, k) => { m4.makeTranslation(pp.x, pp.y, pp.z); pm.setMatrixAt(k, m4); });
    pm.computeBoundingSphere();
    group.add(pm);
  }

  // ---------- fences + telegraph poles + delineator posts ----------
  const thin = [];
  const woodMat = new THREE.MeshLambertMaterial({ color: 0x7a5a3a });
  const fencePosts = [];
  const fenceRails = [];
  for (let s = 60; s < track.length - 40;) {
    const len = randRange(rng, 60, 220);
    if (rng() < theme.fences) {
      const side = rng() < 0.5 ? -1 : 1;
      if (!(terrain.water && side === terrain.water.side)) {
        const lat = side * (hw + VERGE + 4.5);
        const p = [], idx = [];
        let k = 0, gap = false;
        for (let ss = s; ss < Math.min(track.length, s + len); ss += 3) {
          const ll = terrain.clampLateral(Math.round(ss / track.step), lat);
          if (taken(ss, ll, 3)) { gap = true; continue; }
          track.toWorld(ss, ll, w);
          const y = terrain.height(ss, ll);
          fencePosts.push({ x: w.x, y, z: w.z });
          p.push(w.x, y + 1.05, w.z, w.x, y + 0.95, w.z, w.x, y + 0.6, w.z, w.x, y + 0.5, w.z);
          if (k > 0 && !gap) { const a = (k - 1) * 4, b = k * 4; idx.push(a, b, a + 1, a + 1, b, b + 1, a + 2, b + 2, a + 3, a + 3, b + 2, b + 3); }
          k++; gap = false;
        }
        if (k > 1) {
          const g = new THREE.BufferGeometry();
          g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
          g.setIndex(idx); g.computeVertexNormals();
          fenceRails.push(g);
        }
      }
    }
    s += len + randRange(rng, 40, 200);
  }
  if (fenceRails.length) {
    const fm = new THREE.Mesh(mergeGeometries(fenceRails), new THREE.MeshLambertMaterial({ color: 0x8a6a48, side: THREE.DoubleSide }));
    group.add(fm);
  }
  // delineator posts (white with reflector) every 50 m on both sides
  for (let s = 50; s < track.length; s += 50) for (const side of [-1, 1]) {
    const lat = side * (hw + 0.9);
    track.toWorld(s, lat, w);
    thin.push({ x: w.x, y: track.sample(s, tmp).y, z: w.z, side });
  }
  const delGeo = mergeGeometries([paint(at(new THREE.BoxGeometry(0.12, 1, 0.12), 0, 0.5, 0), 0xf5f5f5), paint(at(new THREE.BoxGeometry(0.13, 0.2, 0.13), 0, 0.85, 0), 0x111111)]);
  const allPosts = [...fencePosts.map((p) => ({ ...p, fence: true })), ...thin];
  if (allPosts.length) {
    const fp = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.07, 0.08, 1.2, 5).translate(0, 0.6, 0), woodMat, fencePosts.length || 1);
    fencePosts.forEach((pp, k) => { m4.makeTranslation(pp.x, pp.y, pp.z); fp.setMatrixAt(k, m4); });
    fp.count = fencePosts.length;
    fp.computeBoundingSphere();
    const dm = new THREE.InstancedMesh(delGeo, new THREE.MeshLambertMaterial({ vertexColors: true }), thin.length);
    thin.forEach((pp, k) => { m4.makeTranslation(pp.x, pp.y, pp.z); dm.setMatrixAt(k, m4); });
    dm.computeBoundingSphere();
    group.add(fp, dm);
  }
  // telegraph poles with wires
  if (theme.poles > 0) {
    const side = rng() < 0.5 ? -1 : 1;
    const poleGeo = mergeGeometries([paint(at(new THREE.CylinderGeometry(0.12, 0.16, 8, 6), 0, 4, 0), 0x5a4532), paint(at(new THREE.BoxGeometry(1.6, 0.12, 0.12), 0, 7.4, 0), 0x5a4532)]);
    const poles = [];
    const wire = [];
    let prev = null;
    for (let s = 40; s < track.length; s += 45) {
      if (fbm2(s * 0.004, 3, terrain.seed, 2) > theme.poles + 0.25) { prev = null; continue; }
      const lat = terrain.clampLateral(Math.round(s / track.step), side * (hw + VERGE + 7));
      if (taken(s, lat, 1)) continue;   // the wires pass over the building's forecourt
      track.toWorld(s, lat, w);
      const y = terrain.height(s, lat);
      track.sample(s, tmp);
      poles.push({ x: w.x, y, z: w.z, h: tmp.heading });
      const tops = [-0.7, 0.7].map((o) => ({ x: w.x + Math.cos(tmp.heading) * o, y: y + 7.5, z: w.z + Math.sin(tmp.heading) * o }));
      if (prev) for (let k = 0; k < 2; k++) {
        const a = prev[k], b = tops[k];
        for (let t = 0; t < 6; t++) {
          const t0 = t / 6, t1 = (t + 1) / 6;
          const sag = (u) => -Math.sin(u * Math.PI) * 0.8;
          wire.push(a.x + (b.x - a.x) * t0, a.y + (b.y - a.y) * t0 + sag(t0), a.z + (b.z - a.z) * t0, a.x + (b.x - a.x) * t1, a.y + (b.y - a.y) * t1 + sag(t1), a.z + (b.z - a.z) * t1);
        }
      }
      prev = tops;
    }
    if (poles.length) {
      const pm = new THREE.InstancedMesh(poleGeo, new THREE.MeshLambertMaterial({ vertexColors: true }), poles.length);
      poles.forEach((pp, k) => { e.set(0, -pp.h, 0); q.setFromEuler(e); m4.compose(pos.set(pp.x, pp.y, pp.z), q, sc.setScalar(1)); pm.setMatrixAt(k, m4); });
      pm.computeBoundingSphere();
      pm.castShadow = shadows;
      group.add(pm);
      const wg = new THREE.BufferGeometry();
      wg.setAttribute('position', new THREE.Float32BufferAttribute(wire, 3));
      group.add(new THREE.LineSegments(wg, new THREE.LineBasicMaterial({ color: 0x222222, transparent: true, opacity: 0.6 })));
    }
  }

  // ---------- curve warning signs ----------
  const signMats = { '1': new THREE.MeshBasicMaterial({ map: signTexture(renderer, 1) }), '-1': new THREE.MeshBasicMaterial({ map: signTexture(renderer, -1) }) };
  const signPole = new THREE.CylinderGeometry(0.05, 0.05, 1.6, 6); signPole.translate(0, 0.8, 0);
  const signPlate = new THREE.PlaneGeometry(1.1, 1.1); signPlate.translate(0, 2.0, 0);
  const poleMat = new THREE.MeshLambertMaterial({ color: 0x999999 });
  for (const sg of roadside.signs) {
    const lat = sg.side * (hw + 2.4);
    track.toWorld(sg.s, lat, w);
    track.sample(sg.s, tmp);
    const g = new THREE.Group();
    g.position.set(w.x, tmp.y, w.z);
    g.rotation.y = -tmp.heading;
    const pl = new THREE.Mesh(signPlate, signMats[String(sg.dir)]);
    pl.rotation.y = 0; // plane faces +z = towards the approaching rider
    g.add(new THREE.Mesh(signPole, poleMat), pl);
    group.add(g);
  }

  // ---------- start / finish gantries ----------
  const gantry = (s, text, color) => {
    track.sample(s, tmp);
    const g = new THREE.Group();
    const c = track.toWorld(s, 0, {});
    g.position.set(c.x, tmp.y, c.z);
    g.rotation.y = -tmp.heading;
    const pillarMat = new THREE.MeshStandardMaterial({ color: 0x30343c, metalness: 0.6, roughness: 0.4 });
    // aluminium event truss: square towers on ballast feet and a box truss across, the banner hung below it
    const span = hw + 1.2;
    const tr = [];
    for (const side of [-1, 1]) {
      tr.push(...trussGeo([side * span, 0.25, 0], [side * span, 7.6, 0], 0.5));
      tr.push(new THREE.BoxGeometry(1.1, 0.25, 1.1).translate(side * span, 0.125, 0));               // ballast foot
    }
    tr.push(...trussGeo([-span - 0.25, 7.85, 0], [span + 0.25, 7.85, 0], 0.5));
    const truss = new THREE.Mesh(mergeGeometries(tr), new THREE.MeshStandardMaterial({ color: 0xc9ced6, metalness: 0.85, roughness: 0.32 }));
    truss.castShadow = true;
    g.add(truss);
    const bm = new THREE.Mesh(new THREE.BoxGeometry(hw * 2 + 1.2, 1.6, 0.12), [pillarMat, pillarMat, pillarMat, pillarMat, new THREE.MeshBasicMaterial({ map: bannerTexture(renderer, text, color) }), new THREE.MeshBasicMaterial({ map: bannerTexture(renderer, text, color) })]);
    bm.position.set(0, 6.6, 0);
    bm.castShadow = true;
    g.add(bm);
    group.add(g);
  };
  // ---------- desert: red buttes and mesas standing in the plain ----------
  if (theme.mesas) buildButtes(group, track, terrain, quality, rng, finishS);
  // ---------- city: rows of tall blocks (lit windows at night) ----------
  if (theme.city) buildCity(group, track, terrain, theme, renderer, quality, rng, finishS);
  // ---------- motorway: blue overhead destination signs ----------
  if (theme.gantries) {
    const places = [['Nordhafen', '12'], ['Altstadt', '5'], ['Flughafen', '21'], ['Bergheim', '34'], ['Südring', '8'], ['Messe', '3'], ['Kesseltal', '46'], ['Weststadt', '9']];
    const pillarMat = new THREE.MeshStandardMaterial({ color: 0x8a9098, metalness: 0.7, roughness: 0.4 });
    let k = 0;
    for (let s = 420; s < finishS - 200; s += 700 + rng() * 300) {
      track.sample(s, tmp);
      const g = new THREE.Group();
      const c = track.toWorld(s, 0, {});
      g.position.set(c.x, tmp.y, c.z);
      g.rotation.y = -tmp.heading;
      for (const side of [-1, 1]) {
        const p = new THREE.Mesh(new THREE.BoxGeometry(0.35, 7.4, 0.35), pillarMat);
        p.position.set(side * (hw + 1.6), 3.7, 0);
        g.add(p);
      }
      const beam = new THREE.Mesh(new THREE.BoxGeometry(hw * 2 + 3.6, 0.3, 0.3), pillarMat);
      beam.position.set(0, 7.2, 0);
      g.add(beam);
      const tex = highwaySignTexture(renderer, [places[k % places.length], places[(k + 3) % places.length]]);
      k++;
      const signMat = new THREE.MeshBasicMaterial({ map: tex });
      const back = new THREE.MeshStandardMaterial({ color: 0x9aa0a8, metalness: 0.5, roughness: 0.5 });
      const sign = new THREE.Mesh(new THREE.BoxGeometry(6.4, 3.2, 0.12), [back, back, back, back, signMat, back]);
      sign.position.set(hw * 0.45, 6.0, 0.2);
      sign.castShadow = shadows;
      g.add(sign);
      group.add(g);
    }
  }

  gantry(34, 'ROAD RAGE', '#c81d25');
  gantry(finishS, 'ZIEL', '#1d5fc8');

  const grass = buildGrass(track, terrain, theme, quality, hw, VERGE, (s, lat) => taken(s, lat, 0) || (plan && plan.some((o) => o.kind === 'tanke' && lat * o.side > 0 && Math.abs(Math.abs(s - o.s) - 7.2) < 3.2 && Math.abs(lat) < Math.abs(o.lat))));
  if (grass) group.add(grass.group);
  return { group, update(playerS) { if (grass) grass.update(playerS); if (houses) houses.update(playerS); for (const l of lod) { const near = Math.abs(l.s - playerS) < lodRange; l.near.visible = near; if (l.far) l.far.visible = !near; } } };
}

// High-rise blocks close to the road. A few prototype sizes with UVs in metres (windows keep their size),
// instanced with tinted concrete. At night the emissive map lights random windows.
function buildCity(group, track, terrain, theme, renderer, quality, rng, finishS) {
  const hw = track.halfWidth;
  const TILE = 24;
  const sizes = [];
  for (const w of [12, 18, 24]) for (const h of [12, 21, 30, 42]) sizes.push({ w, h, d: 14 });
  sizes.push({ w: 18, h: 60, d: 16, tower: true }, { w: 24, h: 57, d: 18, tower: true });
  // box with facade uvs in metres / TILE; faces: +x, -x, +y, -y, +z, -z (4 vertices each)
  const facadeBox = (w, h, d, y0, tileH = TILE, topUv = [0.01, 0.99]) => {
    const g = new THREE.BoxGeometry(w, h, d).translate(0, y0 + h / 2, 0);
    const uv = g.attributes.uv;
    const dims = [[d, h], [d, h], [0, 0], [0, 0], [w, h], [w, h]];
    for (let f = 0; f < 6; f++) for (let v = 0; v < 4; v++) {
      const i = f * 4 + v;
      const [fw, fh] = dims[f];
      if (!fw) uv.setXY(i, topUv[0], topUv[1]); else uv.setXY(i, uv.getX(i) * fw / TILE, uv.getY(i) * fh / tileH);
    }
    return g;
  };
  const protos = sizes.map(({ w, h, d }) => facadeBox(w, h, d, -2));
  // ground floor shop band (slightly proud of the facade): 6 m tall, the texture spans it once
  const shopProtos = sizes.map(({ w, d }) => facadeBox(w + 0.3, 6, d + 0.3, -1, 6));
  // awnings over the shop windows on both long faces, one colour per building (instance colour)
  const vc = (g, c) => { const col = new THREE.Color(c), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let k = 0; k < n; k++) col.toArray(a, k * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g.index ? g.toNonIndexed() : g; };
  const awningProtos = sizes.map(({ w, d }) => {
    const parts = [];
    const n = Math.round(w / 6);
    for (let k = 0; k < n; k++) for (const sz of [-1, 1]) {
      const x = -w / 2 + (k + 0.5) * (w / n) - 0.6;
      if ((k * 7 + (sz > 0 ? 3 : 0) + w) % 3 === 0) continue;   // not every shop has one
      parts.push(vc(new THREE.BoxGeometry(w / n - 2.2, 0.06, 1.5).rotateX(sz * 0.38).translate(x, 3.05, sz * (d / 2 + 0.15 + 0.68)), 0xffffff));
      parts.push(vc(new THREE.BoxGeometry(w / n - 2.2, 0.32, 0.04).translate(x, 2.66, sz * (d / 2 + 0.15 + 1.38)), 0xdddddd));   // valance
    }
    return parts.length ? mergeGeometries(parts) : null;
  });
  // roofs: parapet, air-conditioning units, a water tank or an antenna mast
  const modelled = !!getModel('gebaeude'), unitLists = [];
  const roofProtos = sizes.map(({ w, h, d, tower }, k) => {
    const top = h - 2, parts = [];
    const grey = 0x8f8d88, dark = 0x55575a;
    parts.push(vc(new THREE.BoxGeometry(w, 0.9, 0.3).translate(0, top + 0.45, d / 2 - 0.15), grey), vc(new THREE.BoxGeometry(w, 0.9, 0.3).translate(0, top + 0.45, -d / 2 + 0.15), grey));
    parts.push(vc(new THREE.BoxGeometry(0.3, 0.9, d).translate(w / 2 - 0.15, top + 0.45, 0), grey), vc(new THREE.BoxGeometry(0.3, 0.9, d).translate(-w / 2 + 0.15, top + 0.45, 0), grey));
    const r = mulberry32(k * 97 + 5);
    const units = [];
    for (let q = 0; q < 2 + Math.floor(r() * 3); q++) if (modelled) units.push(['klima', (r() - 0.5) * (w - 4), (r() - 0.5) * (d - 4), Math.floor(r() * 4)]); else parts.push(vc(new THREE.BoxGeometry(1.6, 1.1, 2.2).translate((r() - 0.5) * (w - 4), top + 0.55, (r() - 0.5) * (d - 4)), 0xb7b9bb));
    if (tower) {
      parts.push(vc(new THREE.BoxGeometry(w * 0.55, 3.5, d * 0.55).translate(0, top + 1.75, 0), dark));
      parts.push(vc(new THREE.CylinderGeometry(0.12, 0.2, 9, 6).translate(w * 0.15, top + 3.5 + 4.5, 0), 0xc8c8c8));
    } else if (r() < 0.5 && modelled) units.push(['wassertank', w * 0.22, -d * 0.15, 0]);
    else if (r() < 0.5) {
      parts.push(vc(new THREE.CylinderGeometry(1.3, 1.3, 2.6, 12).translate(w * 0.22, top + 2.6, -d * 0.15), 0x7a5a3a));
      for (const [lx, lz] of [[-0.8, -0.8], [0.8, -0.8], [-0.8, 0.8], [0.8, 0.8]]) parts.push(vc(new THREE.BoxGeometry(0.12, 1.3, 0.12).translate(w * 0.22 + lx, top + 0.65, -d * 0.15 + lz), dark));
    }
    unitLists[k] = units.map((u) => [u[0], u[1], top, u[2], u[3]]);
    return mergeGeometries(parts);
  });
  const night = !!theme.night;
  const mats = Array.from({ length: FACADE_STYLES }, (_, st) => new THREE.MeshStandardMaterial({
    map: facadeTexture(renderer, false, st), roughness: st === 2 ? 0.18 : 0.78, metalness: st === 2 ? 0.55 : 0.04,
    emissiveMap: night ? facadeTexture(renderer, true, st) : null, emissive: night ? 0xffffff : 0x000000, emissiveIntensity: night ? 1.05 : 0,
  }));
  const shopMats = Array.from({ length: SHOP_VARIANTS }, (_, v) => new THREE.MeshStandardMaterial({ map: shopTexture(renderer, false, v), roughness: 0.6, metalness: 0.05,
    emissiveMap: night ? shopTexture(renderer, true, v) : null, emissive: night ? 0xffffff : 0x000000, emissiveIntensity: night ? 0.85 : 0 }));
  const detailMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, metalness: 0.1 });
  const items = sizes.map(() => []);
  const w = {}, tmp = {};
  for (const side of [-1, 1]) {
    let s = 60 + rng() * 30;
    while (s < finishS + 150) {
      // towers now and then, otherwise a normal block
      const k = rng() < 0.1 ? sizes.length - 1 - Math.floor(rng() * 2) : Math.floor(rng() * (sizes.length - 2));
      const { w: bw, d } = sizes[k];
      const lat = side * (hw + VERGE + 5 + d / 2 + rng() * 5);
      const ll = terrain.clampLateral(Math.round(s / track.step), lat);
      const h = sizes[k].h;
      const style = sizes[k].tower ? (rng() < 0.75 ? 2 : 3) : h >= 42 && rng() < 0.4 ? 2 : [0, 0, 1, 1, 1, 3, 3, 2][Math.floor(rng() * 8)];
      if (Math.abs(ll - lat) < 0.5 && !(s > 10 && s < 60)) items[k].push({ s: s + bw / 2, lat, side, style });
      s += bw + 3 + rng() * 9;
    }
  }
  const tints = [[0xffffff, 0xe6dccb, 0xd4dbe2, 0xf0e2d2, 0xc9c4bd, 0xe0e6ea], [0xffffff, 0xe8d8d0, 0xd8c8c0, 0xf2e6dc], [0xffffff, 0xdde8f0, 0xe8f0ea, 0xd0d8e8], [0xffffff, 0xf0e8d8, 0xe0e4e8, 0xf4dcc8]];
  const awningCols = [0xc0392b, 0x1f6f4a, 0x1f5fa8, 0xe0a020, 0x7d3c98, 0x3a3a3a, 0xd35400, 0x2c7a7b];
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), sc = new THREE.Vector3(1, 1, 1), p = new THREE.Vector3(), col = new THREE.Color();
  const inst = (geo, mat, list, colorFn) => {
    const im = new THREE.InstancedMesh(geo, mat, list.length);
    list.forEach((it, j) => { im.setMatrixAt(j, it.m); if (colorFn) im.setColorAt(j, col.set(colorFn(it))); });
    im.computeBoundingSphere();
    im.castShadow = quality === 'high';
    im.receiveShadow = true;
    group.add(im);
    return im;
  };
  items.forEach((list, k) => {
    if (!list.length) return;
    for (const it of list) {
      track.toWorld(it.s, it.lat, w);
      track.sample(it.s, tmp);
      p.set(w.x, terrain.height(it.s, it.lat), w.z);
      e.set(0, -tmp.heading + (it.side > 0 ? Math.PI : 0), 0); q.setFromEuler(e);
      it.m = new THREE.Matrix4().compose(p, q, sc);
      it.tint = tints[it.style][Math.floor(rng() * tints[it.style].length)];
      it.awning = awningCols[Math.floor(rng() * awningCols.length)];
      it.shops = Math.floor(rng() * SHOP_VARIANTS);
    }
    for (let st = 0; st < FACADE_STYLES; st++) {
      const sub = list.filter((it) => it.style === st);
      if (sub.length) inst(protos[k], mats[st], sub, (it) => it.tint);
    }
    for (let v = 0; v < SHOP_VARIANTS; v++) {
      const sub = list.filter((it) => it.shops === v);
      if (sub.length) inst(shopProtos[k], shopMats[v], sub);
    }
    if (awningProtos[k]) inst(awningProtos[k], detailMat, list, (it) => it.awning).castShadow = false;
    if (modelled && quality !== 'low') roofUnits(group, list, unitLists[k]);
    if (quality !== 'low') inst(roofProtos[k], detailMat, list, () => 0xffffff).castShadow = false;
  });
  buildSidewalks(group, track, terrain, renderer, finishS);
  if (modelled && quality !== 'low') buildStreetFurniture(group, track, terrain, theme, rng, finishS, quality);
}

// City sidewalks: a granite kerb 12 cm above the asphalt, then concrete slabs out to the shop fronts.
// Ribbons follow the terrain (sampled every 3 m) so they never float or sink on slopes.
function buildSidewalks(group, track, terrain, renderer, finishS) {
  const hw = track.halfWidth;
  const KERB = 0.13, IN = hw + 0.2, KW = 0.3, OUT = hw + VERGE + 6.5;
  const cols = [IN + KW, IN + KW + 1.6, hw + VERGE + 1.5, hw + VERGE + 4, OUT];
  const walk = { p: [], uv: [], i: [] }, kerb = { p: [], uv: [], i: [] };
  const w = {};
  const end = Math.min(track.length, finishS + 200);
  for (const side of [-1, 1]) {
    const bw = walk.p.length / 3, bk = kerb.p.length / 3;
    let rows = 0;
    for (let s = 0; s <= end; s += 3, rows++) {
      const i = Math.round(s / track.step);
      const yRoad = track.heightAt(s);
      // kerb: vertical face (road level -> top), then the flat top
      for (const [lat, y] of [[IN, yRoad - 0.02], [IN, yRoad + KERB], [IN + KW, yRoad + KERB]]) {
        track.toWorld(s, side * lat, w);
        kerb.p.push(w.x, y, w.z);
        kerb.uv.push(lat, s);
      }
      for (const c of cols) {
        const lat = Math.abs(terrain.clampLateral(i, side * c));
        track.toWorld(s, side * lat, w);
        const y = Math.max(yRoad, terrain.height(s, side * lat)) + KERB;
        walk.p.push(w.x, c === cols[0] ? yRoad + KERB : y, w.z);
        walk.uv.push(lat / 2, s / 2);
      }
    }
    const strip = (o, base, nc) => {
      for (let r = 0; r < rows - 1; r++) for (let c = 0; c < nc - 1; c++) {
        const a = base + r * nc + c, b = a + nc;
        if (side > 0) o.i.push(a, b, a + 1, a + 1, b, b + 1); else o.i.push(a, a + 1, b, a + 1, b + 1, b);
      }
    };
    strip(kerb, bk, 3);
    strip(walk, bw, cols.length);
  }
  const mk = (o, mat) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(o.p, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(o.uv, 2));
    g.setIndex(o.i);
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, mat);
    m.receiveShadow = true;
    m.frustumCulled = false;
    group.add(m);
    return m;
  };
  // zebra crossings every few hundred metres: white bars along the driving direction, worn by tyres
  const zp = [], zuv = [], zi = [], smp = {}, signs = [];
  for (let s0 = 180; s0 < end - 60; s0 += 260 + ((s0 * 7919) % 140)) {
    signs.push({ s: s0 - 0.6, side: 1 }, { s: s0 + 4.6, side: -1 });
    for (let x = -hw + 0.35; x + 0.5 <= hw - 0.3; x += 1.0) {
      const b0 = zp.length / 3;
      for (let k = 0; k <= 4; k++) {
        const s = s0 + k;
        track.sample(s, smp);
        for (const lat of [x, x + 0.5]) {
          track.toWorld(s, lat, w);
          zp.push(w.x, smp.y + 0.012, w.z);
          zuv.push((lat + hw) / 4, s / 4);
        }
        if (k < 4) { const a = b0 + k * 2; zi.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
      }
    }
  }
  if (zp.length) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(zp, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(zuv, 2));
    g.setIndex(zi);
    g.computeVertexNormals();
    const zm = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0xdcdad2, map: wornPaintTexture(renderer), alphaTest: 0.5, roughness: 0.55, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }));
    zm.receiveShadow = true;
    zm.frustumCulled = false;
    group.add(zm);
  }
  // crossing signs on both pavements (facing the traffic of that side)
  if (signs.length) {
    const pole = new THREE.CylinderGeometry(0.04, 0.04, 2.6, 8).translate(0, 1.3, 0);
    const plate = new THREE.PlaneGeometry(0.62, 0.62).translate(0, 2.35, 0.05);
    const back = new THREE.PlaneGeometry(0.62, 0.62).rotateY(Math.PI).translate(0, 2.35, 0.045);
    const poles = new THREE.InstancedMesh(pole, new THREE.MeshStandardMaterial({ color: 0x9aa0a6, metalness: 0.6, roughness: 0.45 }), signs.length);
    const plates = new THREE.InstancedMesh(plate, new THREE.MeshStandardMaterial({ map: crossingSignTexture(renderer), roughness: 0.5 }), signs.length);
    const backs = new THREE.InstancedMesh(back, new THREE.MeshStandardMaterial({ color: 0x8a8e92, metalness: 0.5, roughness: 0.5 }), signs.length);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), sc = new THREE.Vector3(1, 1, 1), p = new THREE.Vector3();
    signs.forEach((sg, j) => {
      const lat = sg.side * (hw + 0.75);
      track.toWorld(sg.s, lat, w);
      track.sample(sg.s, smp);
      p.set(w.x, smp.y + KERB, w.z);
      // plate normal must face the oncoming traffic of that side: -forward for side +1, forward for side -1
      e.set(0, -smp.heading + (sg.side > 0 ? 0 : Math.PI), 0); q.setFromEuler(e);
      m4.compose(p, q, sc);
      poles.setMatrixAt(j, m4); plates.setMatrixAt(j, m4); backs.setMatrixAt(j, m4);
    });
    for (const im of [poles, plates, backs]) { im.castShadow = true; im.frustumCulled = false; group.add(im); }
  }
  mk(walk, new THREE.MeshStandardMaterial({ map: pavingTexture(renderer), roughness: 0.85, metalness: 0, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }));
  mk(kerb, new THREE.MeshStandardMaterial({ color: 0xb4b2ac, roughness: 0.7, metalness: 0, side: THREE.DoubleSide }));
}
