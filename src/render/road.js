// Road ribbon, gravel verge and the rolling terrain on both sides, built in chunks along the track.
import * as THREE from 'three';
import { fbm2 } from '../core/noise.js';
import { asphaltTexture, grassTexture, gravelTexture } from './textures.js';

export const VERGE = 2.2;
const ROWS = [0, 1.5, 3.5, 6, 10, 16, 25, 38, 56, 80, 115, 160, 220, 300, 420];
const CHUNK = 64; // samples per chunk
const smoothstep = (a, b, t) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); };

export function createTerrainModel(track, theme, seed) {
  const n = track.count;
  // Max curvature in a window → how far the terrain may reach on the inner side before folding.
  const limPos = new Float32Array(n), limNeg = new Float32Array(n);
  const W = 50;
  const kp = new Float32Array(n), kn = new Float32Array(n);
  const tmp = {};
  for (let i = 0; i < n; i++) { const k = track.sample(i * track.step, tmp).curve; kp[i] = Math.max(0, k); kn[i] = Math.max(0, -k); }
  for (let i = 0; i < n; i++) {
    let mp = 0, mn = 0;
    for (let j = Math.max(0, i - W); j <= Math.min(n - 1, i + W); j++) { if (kp[j] > mp) mp = kp[j]; if (kn[j] > mn) mn = kn[j]; }
    limPos[i] = mp > 0 ? 0.8 / mp : 1e9;
    limNeg[i] = mn > 0 ? 0.8 / mn : 1e9;
  }
  let minY = Infinity;
  for (let i = 0; i < n; i++) minY = Math.min(minY, track.sample(i * track.step, tmp).y);
  const water = theme.water ? { side: theme.water.side, level: minY - 9, color: theme.water.color } : null;
  const hw = track.halfWidth;

  function clampLateral(i, lat) {
    const lim = lat > 0 ? limPos[Math.min(n - 1, Math.max(0, i))] : limNeg[Math.min(n - 1, Math.max(0, i))];
    return Math.sign(lat) * Math.min(Math.abs(lat), lim);
  }

  const p = {};
  function height(s, lat) {
    const roadY = track.sample(s, tmp).y;
    const d = Math.abs(lat) - (hw + VERGE);
    if (d <= 0) return roadY - 0.08 - Math.max(0, Math.abs(lat) - hw) * 0.05;
    track.toWorld(s, lat, p);
    const ditch = -0.75 * Math.exp(-((d - 2.4) ** 2) / 2.5);
    const n1 = fbm2(p.x * theme.hillScale, p.z * theme.hillScale, seed, 4);
    const n2 = fbm2(p.x * 0.02, p.z * 0.02, seed + 9, 2);
    let y = roadY - 0.2 + ditch + ((n1 - 0.28) * theme.hills + (n2 - 0.5) * 2.5) * smoothstep(5, 110, d) + smoothstep(0, 6, d) * 0.4;
    if (water && Math.sign(lat) === water.side) {
      y = y + (water.level - 7 - y) * smoothstep(6, 40, d);
    }
    return y;
  }
  return { height, clampLateral, water, minY, seed };
}

export function buildRoad(track, theme, terrain, renderer, quality) {
  const group = new THREE.Group();
  const asphalt = asphaltTexture(renderer, track.halfWidth);
  const grass = grassTexture(renderer);
  const gravel = gravelTexture(renderer);
  const roadMat = new THREE.MeshStandardMaterial({ map: asphalt, roughness: 0.88, metalness: 0.0, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const vergeMat = new THREE.MeshLambertMaterial({ map: gravel, color: theme.verge, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
  const terrainMat = new THREE.MeshLambertMaterial({ map: grass, vertexColors: true });
  const hw = track.halfWidth;
  const n = track.count;
  const tmp = {}, w = {};
  const grassCols = theme.grass.map((c) => new THREE.Color(c));
  const farCol = new THREE.Color(theme.far);
  const fieldCols = [new THREE.Color(0xc9b14a), new THREE.Color(0x9a7a3c), new THREE.Color(0x6f9a38), new THREE.Color(0xb8a050), new THREE.Color(0x4e7a2a)];
  const rockCol = new THREE.Color(theme.mesas ? 0xa8552e : 0x7f7a6e);
  const tStep = quality === 'low' ? 3 : 2;

  for (let c0 = 0; c0 < n - 1; c0 += CHUNK) {
    const c1 = Math.min(n - 1, c0 + CHUNK);
    // --- Road + verge ---
    const rp = [], ruv = [], ridx = [];
    const vp = [], vuv = [], vidx = [];
    const laterals = [-hw - VERGE, -hw, hw, hw + VERGE];
    for (let i = c0; i <= c1; i++) {
      const s = Math.min(i * track.step, track.length);
      track.sample(s, tmp);
      for (let k = 0; k < 4; k++) {
        const lat = laterals[k];
        track.toWorld(s, lat, w);
        const y = k === 0 || k === 3 ? tmp.y - 0.12 : tmp.y;
        if (k === 1 || k === 2) { rp.push(w.x, y, w.z); ruv.push(k === 1 ? 0 : 1, s / 12); }
        vp.push(w.x, y - 0.01, w.z); vuv.push(lat / 3, s / 3);
      }
      if (i < c1) {
        const r = (i - c0) * 2, v = (i - c0) * 4;
        ridx.push(r, r + 1, r + 2, r + 1, r + 3, r + 2);
        vidx.push(v, v + 1, v + 4, v + 1, v + 5, v + 4, v + 2, v + 3, v + 6, v + 3, v + 7, v + 6);
      }
    }
    const roadGeo = new THREE.BufferGeometry();
    roadGeo.setAttribute('position', new THREE.Float32BufferAttribute(rp, 3));
    roadGeo.setAttribute('uv', new THREE.Float32BufferAttribute(ruv, 2));
    roadGeo.setIndex(ridx);
    roadGeo.computeVertexNormals();
    const road = new THREE.Mesh(roadGeo, roadMat);
    road.receiveShadow = true;
    group.add(road);
    const vergeGeo = new THREE.BufferGeometry();
    vergeGeo.setAttribute('position', new THREE.Float32BufferAttribute(vp, 3));
    vergeGeo.setAttribute('uv', new THREE.Float32BufferAttribute(vuv, 2));
    vergeGeo.setIndex(vidx);
    vergeGeo.computeVertexNormals();
    const verge = new THREE.Mesh(vergeGeo, vergeMat);
    verge.receiveShadow = true;
    group.add(verge);

    // --- Terrain both sides ---
    const tp = [], tc = [], tuv = [], tidx = [];
    let vcount = 0;
    for (const side of [-1, 1]) {
      const base = vcount;
      const cols = [];
      for (let i = c0; i <= c1 + tStep - 1; i += tStep) {
        const ii = Math.min(i, c1);
        cols.push(ii);
        const s = Math.min(ii * track.step, track.length);
        for (const d of ROWS) {
          const lat = terrain.clampLateral(ii, side * (hw + VERGE + d));
          track.toWorld(s, lat, w);
          const y = terrain.height(s, lat);
          tp.push(w.x, y, w.z);
          tuv.push(w.x / 5, w.z / 5);
          // colour: grass patches, fields far away, blend into haze colour
          const pn = fbm2(w.x * 0.012, w.z * 0.012, terrain.seed + 3, 3);
          const col = grassCols[Math.min(grassCols.length - 1, Math.floor(pn * grassCols.length * 1.2))].clone();
          const dd = Math.abs(lat) - hw - VERGE;
          if (theme.crops > 0 && dd > 18) {
            const fx = Math.floor(w.x / 70), fz = Math.floor(w.z / 55);
            const h = Math.abs(Math.sin(fx * 12.9898 + fz * 78.233) * 43758.5453) % 1;
            if (h < theme.crops) col.lerp(fieldCols[Math.floor(h * 97) % fieldCols.length], 0.85);
          }
          if (dd < 4) col.multiplyScalar(0.85);
          col.lerp(farCol, smoothstep(120, 420, dd) * 0.7);
          const v = 0.92 + fbm2(w.x * 0.08, w.z * 0.08, 77, 2) * 0.16;
          tc.push(col.r * v, col.g * v, col.b * v);
          vcount++;
        }
      }
      const R = ROWS.length;
      for (let a = 0; a < cols.length - 1; a++) {
        for (let r = 0; r < R - 1; r++) {
          const i0 = base + a * R + r, i1 = i0 + R;
          if (side > 0) tidx.push(i0, i0 + 1, i1, i0 + 1, i1 + 1, i1);
          else tidx.push(i0 + 1, i0, i1 + 1, i0, i1, i1 + 1);
        }
      }
    }
    const tg = new THREE.BufferGeometry();
    tg.setAttribute('position', new THREE.Float32BufferAttribute(tp, 3));
    tg.setAttribute('color', new THREE.Float32BufferAttribute(tc, 3));
    tg.setAttribute('uv', new THREE.Float32BufferAttribute(tuv, 2));
    tg.setIndex(tidx);
    tg.computeVertexNormals();
    // steep slopes become rock
    const nrm = tg.attributes.normal, colA = tg.attributes.color;
    for (let k = 0; k < nrm.count; k++) {
      const ny = Math.abs(nrm.getY(k));
      if (ny < 0.8) {
        const t = smoothstep(0.8, 0.55, ny);
        colA.setXYZ(k, colA.getX(k) + (rockCol.r - colA.getX(k)) * t, colA.getY(k) + (rockCol.g - colA.getY(k)) * t, colA.getZ(k) + (rockCol.b - colA.getZ(k)) * t);
      }
    }
    const terr = new THREE.Mesh(tg, terrainMat);
    terr.receiveShadow = quality !== 'low';
    group.add(terr);
  }

  // Big ground plate under everything (fills gaps far away)
  const ground = new THREE.Mesh(new THREE.CircleGeometry(3000, 48), new THREE.MeshLambertMaterial({ color: farCol.clone().multiplyScalar(0.9) }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = terrain.minY - 12;
  ground.frustumCulled = false;
  group.add(ground);

  let water = null;
  if (terrain.water) {
    const wm = new THREE.MeshStandardMaterial({ color: terrain.water.color, roughness: 0.18, metalness: 0.1, transparent: true, opacity: 0.94 });
    water = new THREE.Mesh(new THREE.CircleGeometry(3200, 64), wm);
    water.rotation.x = -Math.PI / 2;
    water.position.y = terrain.water.level;
    water.frustumCulled = false;
    group.add(water);
    ground.position.y = terrain.water.level - 30;
  }
  return { group, ground, water, roadMat };
}
