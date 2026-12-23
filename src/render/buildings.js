// Houses, barns, petrol stations and city street furniture modelled in Blender (tools/blender/house.py).
// Every building consists of tinted walls and roof, plain parts (palette), window panes and lamps.
import * as THREE from 'three';
import { mulberry32, randRange, pick } from '../core/rng.js';
import { VERGE } from './road.js';
import { getModel } from './assets.js';
import { paletteMaterial } from './palette.js';
import { plasterTexture, roofTexture } from './textures.js';

const BLOCK = 256;
// half size along the road and across it (including porch, forecourt ...)
const SIZE = { landhaus: [5.4, 5.2], fachwerk: [4.8, 5.4], bungalow: [6.6, 7.2], scheune: [6, 6.2], lehmhaus: [5.4, 5.8], tanke: [11, 7.8] };
const BY_THEME = {
  meadow: ['landhaus', 'fachwerk', 'scheune', 'landhaus'], dusk: ['landhaus', 'fachwerk', 'scheune'], coast: ['landhaus', 'bungalow'], desert: ['lehmhaus'],
  forest: ['fachwerk', 'scheune', 'landhaus'], snow: ['fachwerk', 'fachwerk', 'scheune'], autobahn: ['bungalow', 'scheune', 'landhaus'],
};
const WALLS = {
  landhaus: [0xf2e8d5, 0xe8d8b8, 0xf5f5f0, 0xe3c99a, 0xc9d6df, 0xf0d2c0], fachwerk: [0xf5f2ea, 0xf0e8d8, 0xf3e3c4], bungalow: [0xf6f5f1, 0xe4e2dc, 0xd8cbb8], scheune: [0xa04a34, 0x8c6a48, 0x9a5a3a, 0xb8a48a],
  lehmhaus: [0xd9a878, 0xc98f62, 0xe0b88c, 0xcf9a78], tanke: [0xf0efea],
};
const ROOFS = { landhaus: [0xa33a2a, 0x8a4a2a, 0x7a3a2a, 0x5a5a62], fachwerk: [0xa33a2a, 0x7a3a2a, 0x8f4630], bungalow: [0x4a4a52, 0x5c4038, 0x7a3a2a], scheune: [0x7a3a2a, 0x5a5650, 0x8a4a2a] };

// Chooses the places. Returns null while the models are missing (the generated houses are used then).
export function planBuildings(track, theme, terrain, roadside, finishS) {
  const kinds = BY_THEME[theme.id];
  if (!getModel('gebaeude') || theme.city || !kinds) return null;
  const rng = mulberry32(terrain.seed * 19 + 11), hw = track.halfWidth, plan = [];
  const railed = (s, side, half) => roadside.segments.some((g) => g.side === side && g.s1 > s - half && g.s0 < s + half);
  // the ground must be fairly level under the whole building; the floor sits at its highest point
  const site = (kind, s, side, dist) => {
    const [halfS, halfLat] = SIZE[kind];
    if (s < 60 || s > track.length - 60) return null;
    const lat = side * (hw + VERGE + dist + halfLat);
    if (Math.abs(terrain.clampLateral(Math.round(s / track.step), lat) - lat) > 0.1) return null;
    if (plan.some((o) => Math.abs(o.s - s) < o.halfS + halfS + 3 && Math.abs(o.lat - lat) < o.halfLat + halfLat + 3)) return null;
    let lo = Infinity, hi = -Infinity;
    for (const a of [-1, 0, 1]) for (const b of [-1, 0, 1]) { const y = terrain.height(s + a * halfS * 0.9, lat + b * halfLat * 0.9); lo = Math.min(lo, y); hi = Math.max(hi, y); }
    if (hi - lo > 1.15) return null;
    if (terrain.water && side === terrain.water.side && lo < terrain.water.level + 2) return null;
    return { kind, s, lat, side, y: hi - 0.08, halfS, halfLat };
  };
  // one or two petrol stations per track, never behind a guard rail
  for (const at of finishS > 2600 ? [0.3, 0.72] : [0.45]) {
    for (let t = 0; t < 60; t++) {
      const side = terrain.water ? -terrain.water.side : (rng() < 0.5 ? -1 : 1), s = finishS * at + (rng() - 0.5) * finishS * 0.3;
      const b = !railed(s, side, 16) && site('tanke', s, side, 6.5);
      if (b) { plan.push(b); break; }
    }
  }
  for (let s = 120; s < track.length - 100; s += randRange(rng, 90, 240)) {
    if (rng() > theme.houses * 1.15) continue;
    const side = terrain.water && rng() < 0.85 ? -terrain.water.side : (rng() < 0.5 ? -1 : 1), count = rng() < 0.35 ? 3 : 1;
    for (let k = 0; k < count; k++) for (let t = 0; t < 5; t++) {
      const b = site(pick(rng, kinds), s + k * 17 + t * 4, side, randRange(rng, 9, 38));
      if (b) { plan.push(b); break; }
    }
  }
  return plan;
}

// the petrol station stands in its own light at night
function litPalette() { const m = paletteMaterial().clone(); m.emissive.set(0xfff0d8); m.emissiveMap = m.map; m.emissiveIntensity = 0.3; return m; }

let mats = null;
function materials(renderer) {
  if (!mats) {
    const p = plasterTexture(renderer);
    mats = {
      wand: new THREE.MeshStandardMaterial({ map: p.map, normalMap: p.normalMap, roughness: 0.92, vertexColors: true }),
      dach: new THREE.MeshStandardMaterial({ map: roofTexture(renderer), roughness: 0.8, vertexColors: true }),
      glas: new THREE.MeshStandardMaterial({ color: 0x111a24, roughness: 0.07, metalness: 0.45 }),
      glasNacht: new THREE.MeshBasicMaterial({ vertexColors: true, color: new THREE.Color(0.62, 0.55, 0.46) }),
      licht: new THREE.MeshStandardMaterial({ color: 0xf6f0e2, roughness: 0.5, emissive: 0xfff0d0, emissiveIntensity: 0.25 }),
      lichtNacht: new THREE.MeshBasicMaterial({ color: new THREE.Color(1.25, 1.1, 0.85), toneMapped: false }),
      tankeNacht: litPalette(),
      zufahrt: new THREE.MeshStandardMaterial({ color: 0x55565a, roughness: 0.95, side: THREE.DoubleSide }),
    };
    for (const m of Object.values(mats)) m.userData.shared = true;
  }
  return mats;
}

const TINTED = { wand: WALLS, dach: ROOFS };
export function buildBuildings(group, plan, track, theme, terrain, renderer, quality) {
  const { parts } = getModel('gebaeude'), M = materials(renderer), lit = !!(theme.night || theme.lights);
  const rng = mulberry32(terrain.seed * 23 + 5), w = {}, tmp = {}, col = new THREE.Color();
  const e = new THREE.Euler(), q = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1), p = new THREE.Vector3();
  const buckets = new Map(), blocks = [];
  for (const b of plan) {
    track.toWorld(b.s, b.lat, w); track.sample(b.s, tmp);
    e.set(0, -tmp.heading + (b.side > 0 ? Math.PI / 2 : -Math.PI / 2), 0); q.setFromEuler(e);
    b.m = new THREE.Matrix4().compose(p.set(w.x, b.y, w.z), q, one);
    b.tint = { wand: pick(rng, WALLS[b.kind]), dach: ROOFS[b.kind] ? pick(rng, ROOFS[b.kind]) : 0xffffff };
    const key = b.kind + Math.floor(b.s / BLOCK);
    if (!buckets.has(key)) buckets.set(key, { kind: b.kind, s: (Math.floor(b.s / BLOCK) + 0.5) * BLOCK, list: [] });
    buckets.get(key).list.push(b);
    if (b.kind === 'tanke') driveway(group, b, track, terrain, M.zufahrt);
  }
  const matOf = { wand: M.wand, dach: M.dach, teile: paletteMaterial(), teileFern: paletteMaterial(), glas: lit ? M.glasNacht : M.glas, licht: lit ? M.lichtNacht : M.licht };
  for (const { kind, s, list } of buckets.values()) {
    const block = { s, near: [], far: [] };
    for (const n in matOf) {
      const src = parts[kind + '_' + n];
      if (!src) continue;
      const im = new THREE.InstancedMesh(src.geometry, kind === 'tanke' && lit && n.startsWith('teile') ? M.tankeNacht : matOf[n], list.length);
      list.forEach((b, k) => { im.setMatrixAt(k, b.m); if (TINTED[n]) im.setColorAt(k, col.set(b.tint[n])); });
      im.computeBoundingSphere();
      im.castShadow = quality === 'high' && n !== 'glas' && n !== 'licht'; im.receiveShadow = n !== 'glas' && n !== 'licht';
      if (n === 'teile') block.near.push(im); else if (n === 'teileFern') block.far.push(im);
      group.add(im);
    }
    blocks.push(block);
  }
  const range = BLOCK / 2 + (quality === 'high' ? 170 : 90);
  return {
    update(playerS) {
      for (const b of blocks) { const near = Math.abs(b.s - playerS) < range; for (const m of b.near) m.visible = near; for (const m of b.far) m.visible = !near; }
    },
  };
}

// Two asphalt strips from the road to the forecourt of a petrol station.
function driveway(group, b, track, terrain, mat) {
  const hw = track.halfWidth, w = {}, pos = [], idx = [], N = 7, end = Math.abs(b.lat) - b.halfLat + 0.8;
  for (const mid of [-7.2, 7.2]) {
    const base = pos.length / 3;
    for (let i = 0; i <= N; i++) for (let j = 0; j <= 2; j++) {
      const t = i / N, half = 2.6 + 2.6 * (1 - t) ** 3, s = b.s + mid + (j - 1) * half, lat = b.side * (hw - 0.25 + (end - hw + 0.25) * t);   // wider where it meets the road
      const ground = Math.max(terrain.height(s, lat), t < 0.35 ? track.heightAt(s) : -Infinity), y = ground + (b.y + 0.12 - ground) * Math.max(0, (t - 0.6) / 0.4) + 0.035;
      track.toWorld(s, lat, w); pos.push(w.x, Math.max(y, terrain.height(s, lat) + 0.035), w.z);
    }
    for (let i = 0; i < N; i++) for (let j = 0; j < 2; j++) { const a = base + i * 3 + j; idx.push(a, a + 3, a + 1, a + 1, a + 3, a + 4); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const n = g.attributes.normal; for (let i = 0; i < n.count; i++) if (n.getY(i) < 0) n.setXYZ(i, -n.getX(i), -n.getY(i), -n.getZ(i));
  const m = new THREE.Mesh(g, mat); m.receiveShadow = true; group.add(m);
}

// Benches, planters, bins and café tables in front of the shops.
export function buildStreetFurniture(group, track, terrain, theme, rng, finishS, quality) {
  const { parts } = getModel('gebaeude'), M = materials(null), hw = track.halfWidth, lists = {}, w = {}, tmp = {};
  const e = new THREE.Euler(), q = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1), p = new THREE.Vector3();
  for (const side of [-1, 1]) for (let s = 55 + rng() * 20; s < finishS + 100; s += randRange(rng, 13, 34)) {
    const lat = side * (hw + VERGE + 4.15), kind = pick(rng, ['bank', 'kuebel', 'kuebel', 'automat', 'cafe', 'bank']);
    track.toWorld(s, lat, w); track.sample(s, tmp);
    e.set(0, -tmp.heading + (side > 0 ? Math.PI / 2 : -Math.PI / 2), 0);
    const m = new THREE.Matrix4().compose(p.set(w.x, Math.max(track.heightAt(s), terrain.height(s, lat)) + 0.13, w.z), q.setFromEuler(e), one);
    const key = kind + Math.floor(s / BLOCK);
    (lists[key] ||= { kind, items: [] }).items.push(m);
  }
  for (const { kind, items } of Object.values(lists)) for (const [n, mat] of [['teile', paletteMaterial()], ['licht', theme.night ? M.lichtNacht : M.licht]]) {
    if (parts[kind + '_' + n]) instanced(group, parts[kind + '_' + n].geometry, mat, items, quality === 'high');
  }
}
// Air-conditioning units and water tanks on the flat roofs: units = [[kind, x, y, z, quarter turns]] relative to the building.
export function roofUnits(group, list, units) {
  const { parts } = getModel('gebaeude'), byKind = {};
  for (const [kind, x, y, z, turn] of units) for (const it of list) (byKind[kind] ||= []).push(it.m.clone().multiply(new THREE.Matrix4().makeRotationY(turn * Math.PI / 2).setPosition(x, y, z)));
  for (const kind in byKind) instanced(group, parts[kind + '_teile'].geometry, paletteMaterial(), byKind[kind], false);
}
function instanced(group, geo, mat, items, shadow) {
  const im = new THREE.InstancedMesh(geo, mat, items.length);
  items.forEach((m, k) => im.setMatrixAt(k, m));
  im.computeBoundingSphere(); im.castShadow = shadow; im.receiveShadow = true;
  group.add(im);
}
