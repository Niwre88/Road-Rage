// Trees, rocks, houses, fences, guard rails, poles, signs and start/finish gantries.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { mulberry32, randRange, pick } from '../core/rng.js';
import { fbm2 } from '../core/noise.js';
import { VERGE } from './road.js';
import { signTexture, bannerTexture, windowTexture } from './textures.js';

const BLOCK = 512; // metres per instancing block (for frustum culling)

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

// --- Prototype models (unit size, origin at the ground) ---
export function treeGeometry(kind) {
  const parts = [];
  const trunk = 0x6b4a2f;
  switch (kind) {
    case 'oak': {
      parts.push(paint(at(new THREE.CylinderGeometry(0.25, 0.4, 3, 6), 0, 1.5, 0), trunk));
      const greens = [0x3f7a2a, 0x4d8a30, 0x5a9636];
      [[0, 4.2, 0, 2.4], [1.2, 3.6, 0.4, 1.7], [-1.1, 3.7, -0.3, 1.8], [0.2, 5.2, -0.4, 1.6]].forEach(([x, y, z, r], k) =>
        parts.push(paint(jitter(at(new THREE.IcosahedronGeometry(r, 1), x, y, z), 0.5, k + 1), greens[k % 3])));
      break;
    }
    case 'poplar': {
      parts.push(paint(at(new THREE.CylinderGeometry(0.18, 0.3, 2, 6), 0, 1, 0), trunk));
      parts.push(paint(jitter(at(new THREE.IcosahedronGeometry(1, 1), 0, 5.5, 0, 1.3, 4.5, 1.3), 0.3, 4), 0x4a8030));
      break;
    }
    case 'pine': case 'fir': {
      parts.push(paint(at(new THREE.CylinderGeometry(0.2, 0.35, 2.5, 6), 0, 1.25, 0), 0x5a3d26));
      const col = kind === 'fir' ? 0x2c5a2e : 0x355f2a;
      for (let k = 0; k < 4; k++) parts.push(paint(at(new THREE.ConeGeometry(2.6 - k * 0.55, 3.2, 8), 0, 2.6 + k * 1.75, 0), k % 2 ? col : 0x2f5525));
      break;
    }
    case 'palm': {
      for (let k = 0; k < 6; k++) parts.push(paint(at(new THREE.CylinderGeometry(0.2, 0.26, 1.35, 6), k * 0.12, 0.65 + k * 1.3, 0, 1, 1, 1, 0, -0.06 * k), k % 2 ? 0x8a6a45 : 0x7a5c3a));
      for (let k = 0; k < 7; k++) {
        const g = at(new THREE.ConeGeometry(0.45, 4, 4), 0, 2, 0, 1, 1, 0.25);
        g.rotateZ(1.9); g.rotateY((k / 7) * Math.PI * 2); g.translate(0.7, 8.2, 0);
        parts.push(paint(g, k % 2 ? 0x3d8a35 : 0x4e9c3c));
      }
      break;
    }
    case 'cactus': {
      const c = 0x4f7d3a;
      parts.push(paint(at(new THREE.CylinderGeometry(0.42, 0.48, 5, 8), 0, 2.5, 0), c));
      parts.push(paint(at(new THREE.SphereGeometry(0.42, 8, 6), 0, 5, 0), c));
      parts.push(paint(at(new THREE.CylinderGeometry(0.28, 0.28, 1.4, 8), 0.9, 2.2, 0, 1, 1, 1, 0, Math.PI / 2), c));
      parts.push(paint(at(new THREE.CylinderGeometry(0.28, 0.3, 2.0, 8), 1.55, 3.0, 0), c));
      parts.push(paint(at(new THREE.CylinderGeometry(0.26, 0.26, 1.1, 8), -0.75, 2.9, 0, 1, 1, 1, 0, Math.PI / 2), c));
      parts.push(paint(at(new THREE.CylinderGeometry(0.26, 0.28, 1.6, 8), -1.25, 3.6, 0), c));
      break;
    }
    case 'bush': {
      parts.push(paint(jitter(at(new THREE.IcosahedronGeometry(1.3, 1), 0, 0.9, 0, 1.2, 0.85, 1.1), 0.35, 9), 0x4a7f2c));
      parts.push(paint(jitter(at(new THREE.IcosahedronGeometry(0.9, 1), 0.9, 0.7, 0.3), 0.3, 10), 0x568f34));
      break;
    }
    case 'shrub': {
      parts.push(paint(jitter(at(new THREE.IcosahedronGeometry(0.9, 1), 0, 0.55, 0, 1.2, 0.7, 1.2), 0.4, 11), 0x8a8a4a));
      break;
    }
    case 'rock': default: {
      parts.push(paint(jitter(at(new THREE.DodecahedronGeometry(1.4, 0), 0, 0.6, 0, 1.3, 0.8, 1), 0.6, 12), 0x8f7d6a));
      break;
    }
  }
  return mergeGeometries(parts);
}

function houseGeometries() {
  const body = new THREE.BoxGeometry(8, 4.5, 6); body.translate(0, 2.25, 0);
  const roofShape = new THREE.Shape(); roofShape.moveTo(-4.6, 0); roofShape.lineTo(0, 3); roofShape.lineTo(4.6, 0); roofShape.lineTo(-4.6, 0);
  const roof = new THREE.ExtrudeGeometry(roofShape, { depth: 6.8, bevelEnabled: false }); roof.translate(0, 4.5, -3.4);
  const chimney = new THREE.BoxGeometry(0.7, 2, 0.7); chimney.translate(2, 6.6, 1);
  return { body, roof: mergeGeometries([roof.toNonIndexed(), chimney.toNonIndexed()].map((g) => { g.deleteAttribute('uv'); return g; })) };
}

export function buildScenery(track, theme, terrain, roadside, renderer, quality, finishS = track.length) {
  const group = new THREE.Group();
  const rng = mulberry32(terrain.seed * 7 + 3);
  const hw = track.halfWidth;
  const density = theme.treeDensity * (quality === 'low' ? 0.45 : quality === 'medium' ? 0.75 : 1);
  const shadows = quality === 'high';
  const w = {}, tmp = {};
  const blocks = Math.ceil(track.length / BLOCK);
  const castTrees = quality !== 'low';

  // ---------- trees / rocks ----------
  const kinds = [...new Set(theme.trees)];
  const protos = Object.fromEntries(kinds.map((k) => [k, treeGeometry(k)]));
  const treeMat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
  const buckets = {};
  const place = (kind, s, lat, scale, rot, tint) => {
    const b = Math.floor(s / BLOCK);
    const key = kind + ':' + b;
    (buckets[key] ||= { kind, items: [] }).items.push({ s, lat, scale, rot, tint });
  };
  const occupied = []; // houses reserve space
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
  // extra rocks
  if (theme.rocks > 0 && !kinds.includes('rock')) protos.rock = treeGeometry('rock');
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
    const { kind, items } = buckets[key];
    const mesh = new THREE.InstancedMesh(protos[kind], treeMat, items.length);
    items.forEach((it, k) => {
      track.toWorld(it.s, it.lat, w);
      const y = terrain.height(it.s, it.lat);
      e.set(0, it.rot, 0); q.setFromEuler(e);
      sc.setScalar(it.scale); pos.set(w.x, y - 0.15, w.z);
      m4.compose(pos, q, sc);
      mesh.setMatrixAt(k, m4);
      mesh.setColorAt(k, col.setScalar(it.tint));
    });
    mesh.computeBoundingSphere();
    mesh.castShadow = castTrees;
    mesh.receiveShadow = false;
    group.add(mesh);
  }

  // ---------- houses ----------
  if (theme.houses > 0) {
    const { body, roof } = houseGeometries();
    const wallMat = new THREE.MeshLambertMaterial({ map: windowTexture(renderer) });
    wallMat.map.repeat.set(2, 1);
    const roofMat = new THREE.MeshLambertMaterial({ flatShading: true });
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
      const bodies = new THREE.InstancedMesh(body, wallMat, items.length);
      const roofs = new THREE.InstancedMesh(roof, roofMat, items.length);
      const wallCols = [0xf2e8d5, 0xe8d8b8, 0xf5f5f0, 0xd9c7a7, 0xc9d6df];
      const roofCols = [0xa33a2a, 0x7a3a2a, 0x4a4a52, 0x8a4a2a];
      items.forEach((it, k) => {
        track.toWorld(it.s, it.lat, w);
        track.sample(it.s, tmp);
        const y = terrain.height(it.s, it.lat);
        e.set(0, -tmp.heading + (it.side > 0 ? Math.PI / 2 : -Math.PI / 2), 0); q.setFromEuler(e);
        sc.set(randRange(rng, 0.8, 1.2), randRange(rng, 0.9, 1.2), randRange(rng, 0.8, 1.1)); pos.set(w.x, y - 0.5, w.z);
        m4.compose(pos, q, sc);
        bodies.setMatrixAt(k, m4); roofs.setMatrixAt(k, m4);
        bodies.setColorAt(k, col.set(pick(rng, wallCols))); roofs.setColorAt(k, col.set(pick(rng, roofCols)));
      });
      bodies.computeBoundingSphere(); roofs.computeBoundingSphere();
      bodies.castShadow = roofs.castShadow = shadows;
      bodies.receiveShadow = true;
      group.add(bodies, roofs);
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
        let k = 0;
        for (let ss = s; ss < Math.min(track.length, s + len); ss += 3) {
          const ll = terrain.clampLateral(Math.round(ss / track.step), lat);
          track.toWorld(ss, ll, w);
          const y = terrain.height(ss, ll);
          fencePosts.push({ x: w.x, y, z: w.z });
          p.push(w.x, y + 1.05, w.z, w.x, y + 0.95, w.z, w.x, y + 0.6, w.z, w.x, y + 0.5, w.z);
          if (k > 0) { const a = (k - 1) * 4, b = k * 4; idx.push(a, b, a + 1, a + 1, b, b + 1, a + 2, b + 2, a + 3, a + 3, b + 2, b + 3); }
          k++;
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
    for (const side of [-1, 1]) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.6, 7, 0.6), pillarMat);
      p.position.set(side * (hw + 1.2), 3.5, 0);
      p.castShadow = true;
      g.add(p);
    }
    const bm = new THREE.Mesh(new THREE.BoxGeometry(hw * 2 + 3, 1.6, 0.4), [pillarMat, pillarMat, pillarMat, pillarMat, new THREE.MeshBasicMaterial({ map: bannerTexture(renderer, text, color) }), new THREE.MeshBasicMaterial({ map: bannerTexture(renderer, text, color) })]);
    bm.position.set(0, 6.6, 0);
    bm.castShadow = true;
    g.add(bm);
    group.add(g);
  };
  gantry(34, 'ROAD RAGE', '#c81d25');
  gantry(finishS, 'ZIEL', '#1d5fc8');

  return { group };
}
