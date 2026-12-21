// Road ribbon, gravel verge and the rolling terrain on both sides, built in chunks along the track.
import * as THREE from 'three';
import { fbm2 } from '../core/noise.js';
import { asphaltTexture, grassTexture, dirtTexture, rockTexture, waterNormalTexture } from './textures.js';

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
  const asphalt = asphaltTexture(renderer, track.halfWidth, quality === 'high' ? 1024 : 512);
  const grass = grassTexture(renderer, theme);
  const dirt = dirtTexture(renderer, theme);
  const rock = rockTexture(renderer, theme);
  const roadMat = new THREE.MeshStandardMaterial({
    map: asphalt.map, normalMap: asphalt.normalMap, roughnessMap: asphalt.roughnessMap, normalScale: new THREE.Vector2(0.9, 0.9),
    roughness: 1, metalness: 0.0, vertexColors: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
  });
  if (theme.wet) wetRoad(roadMat, theme.wet, theme.night);
  const vergeMat = new THREE.MeshStandardMaterial({ map: dirt.map, normalMap: dirt.normalMap, roughness: 0.95, vertexColors: true, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
  if (theme.snow) { snowCover(roadMat, 'road'); snowCover(vergeMat, 'verge'); }
  const terrainMat = terrainMaterial(grass, dirt, rock, quality);
  const hw = track.halfWidth;
  const n = track.count;
  const tmp = {}, w = {};
  const grassCols = theme.grass.map((c) => new THREE.Color(c));
  const farCol = new THREE.Color(theme.far);
  // inverse of the mean grass colour → vertex tints become relative to the texture
  const meanGrass = grassCols.reduce((a, c) => a.add(c), new THREE.Color(0, 0, 0)).multiplyScalar(1 / grassCols.length);
  const grassInv = new THREE.Color(1 / Math.max(0.05, meanGrass.r), 1 / Math.max(0.05, meanGrass.g), 1 / Math.max(0.05, meanGrass.b));
  const fieldCols = [new THREE.Color(0xc9b14a), new THREE.Color(0x9a7a3c), new THREE.Color(0x6f9a38), new THREE.Color(0xb8a050), new THREE.Color(0x4e7a2a)];
  const tStep = quality === 'low' ? 3 : 2;

  for (let c0 = 0; c0 < n - 1; c0 += CHUNK) {
    const c1 = Math.min(n - 1, c0 + CHUNK);
    // --- Road + verge ---
    const rp = [], ruv = [], ridx = [], rc = [];
    const vp = [], vuv = [], vidx = [], vc = [];
    const laterals = [-hw - VERGE, -hw, hw, hw + VERGE];
    for (let i = c0; i <= c1; i++) {
      const s = Math.min(i * track.step, track.length);
      track.sample(s, tmp);
      for (let k = 0; k < 4; k++) {
        const lat = laterals[k];
        track.toWorld(s, lat, w);
        const y = k === 0 || k === 3 ? tmp.y - 0.12 : tmp.y;
        if (k === 1 || k === 2) {
          rp.push(w.x, y, w.z); ruv.push(k === 1 ? 0 : 1, s / 12);
          const m = 0.9 + fbm2(s * 0.011, k * 3.1, 404, 3) * 0.2;
          rc.push(m, m, m);
        }
        vp.push(w.x, y - 0.01, w.z); vuv.push(lat / 3, s / 3);
        const vm = k === 0 || k === 3 ? 0.78 : 1.0;
        vc.push(vm, vm, vm);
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
    roadGeo.setAttribute('color', new THREE.Float32BufferAttribute(rc, 3));
    roadGeo.setIndex(ridx);
    roadGeo.computeVertexNormals();
    const road = new THREE.Mesh(roadGeo, roadMat);
    road.receiveShadow = true;
    group.add(road);
    const vergeGeo = new THREE.BufferGeometry();
    vergeGeo.setAttribute('position', new THREE.Float32BufferAttribute(vp, 3));
    vergeGeo.setAttribute('uv', new THREE.Float32BufferAttribute(vuv, 2));
    vergeGeo.setAttribute('color', new THREE.Float32BufferAttribute(vc, 3));
    vergeGeo.setIndex(vidx);
    vergeGeo.computeVertexNormals();
    const verge = new THREE.Mesh(vergeGeo, vergeMat);
    verge.receiveShadow = true;
    group.add(verge);

    // --- Terrain both sides ---
    const tp = [], tc = [], tuv = [], tidx = [], tsp = [];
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
          tuv.push(w.x / 4, w.z / 4);
          // colour: grass patches, fields far away, blend into haze colour
          const pn = fbm2(w.x * 0.012, w.z * 0.012, terrain.seed + 3, 3);
          const col = grassCols[Math.min(grassCols.length - 1, Math.floor(pn * grassCols.length * 1.2))].clone();
          const dd = Math.abs(lat) - hw - VERGE;
          if (theme.crops > 0 && dd > 18) {
            const fx = Math.floor(w.x / 70), fz = Math.floor(w.z / 55);
            const h = Math.abs(Math.sin(fx * 12.9898 + fz * 78.233) * 43758.5453) % 1;
            if (h < theme.crops) col.lerp(fieldCols[Math.floor(h * 97) % fieldCols.length], 0.85);
          }
          // grass texture carries the colour: the tint is a gentle variation around white
          const tint = col.clone().multiply(grassInv);
          tint.lerp(farCol.clone().multiply(grassInv), smoothstep(120, 420, dd) * 0.6);
          const v = 0.9 + fbm2(w.x * 0.06, w.z * 0.06, 77, 2) * 0.2;
          tc.push(tint.r * v, tint.g * v, tint.b * v);
          // dirt near the verge and in random patches
          const patch = smoothstep(0.66, 0.78, fbm2(w.x * 0.03, w.z * 0.03, terrain.seed + 11, 3));
          tsp.push(0, Math.max(dd < 1.6 ? 0.85 : dd < 3.5 ? 0.35 : 0, patch * 0.8));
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
    tg.setAttribute('splat', new THREE.Float32BufferAttribute(tsp, 2));
    tg.setIndex(tidx);
    tg.computeVertexNormals();
    // steep slopes become rock
    const nrm = tg.attributes.normal, spA = tg.attributes.splat;
    for (let k = 0; k < nrm.count; k++) spA.setX(k, smoothstep(0.86, 0.62, Math.abs(nrm.getY(k))));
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

  let water = null, wt = 0;
  if (terrain.water) {
    const wn = waterNormalTexture(renderer);
    const wm = new THREE.MeshStandardMaterial({ color: terrain.water.color, roughness: 0.06, metalness: 0.0, normalMap: wn, normalScale: new THREE.Vector2(0.35, 0.35) });
    wn.repeat.set(160, 160);
    water = new THREE.Mesh(new THREE.CircleGeometry(3200, 64), wm);
    water.rotation.x = -Math.PI / 2;
    water.position.y = terrain.water.level;
    water.frustumCulled = false;
    group.add(water);
    ground.position.y = terrain.water.level - 30;
  }
  return { group, ground, water, roadMat, update(dt, cam) {
    if (!water) return;
    // keep the ripples fixed in the world although the plane follows the camera, plus a slow drift
    wt += dt;
    const nm = water.material.normalMap;
    nm.offset.set((cam.x / 6400) * 160 + wt * 0.01, (-cam.z / 6400) * 160 + wt * 0.006);
  } };
}

// Ground shader: grass at two scales (anti-tiling) blended with dirt and rock by a per-vertex splat (x = rock, y = dirt).
function terrainMaterial(grass, dirt, rock, quality) {
  const m = new THREE.MeshStandardMaterial({ map: grass.map, normalMap: quality === 'low' ? null : grass.normalMap, normalScale: new THREE.Vector2(0.8, 0.8), roughness: 1, metalness: 0, vertexColors: true });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.dirtMap = { value: dirt.map };
    sh.uniforms.rockMap = { value: rock.map };
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec2 splat;\nvarying vec2 vSplat;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvSplat = splat;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform sampler2D dirtMap;\nuniform sampler2D rockMap;\nvarying vec2 vSplat;')
      .replace('#include <map_fragment>', `
        vec3 gA = texture2D(map, vMapUv).rgb;
        vec3 gB = texture2D(map, vMapUv * 0.29 + vec2(0.37, 0.11)).rgb;
        vec3 grassC = mix(gA, gB, 0.45) * vColor.rgb;
        vec3 dirtC = texture2D(dirtMap, vMapUv * 1.3).rgb;
        vec3 rockC = texture2D(rockMap, vMapUv * 0.6).rgb;
        vec3 groundC = mix(grassC, dirtC, clamp(vSplat.y, 0.0, 1.0));
        groundC = mix(groundC, rockC, clamp(vSplat.x, 0.0, 1.0));
        diffuseColor.rgb *= groundC;`)
      .replace('#include <color_fragment>', '');
  };
  m.customProgramCacheKey = () => 'terrain-splat';
  return m;
}

// Snow pass: ploughed snow along the road edges, packed snow between the wheel tracks,
// and the verges mostly white. Patchy, from world-space noise.
function snowCover(m, kind) {
  m.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vSnowPos;')
      .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvSnowPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vSnowPos;
        float sHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float sNoise(vec2 p) {
          vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(mix(sHash(i), sHash(i + vec2(1, 0)), u.x), mix(sHash(i + vec2(0, 1)), sHash(i + vec2(1, 1)), u.x), u.y);
        }`)
      .replace('#include <map_fragment>', `#include <map_fragment>
        float sn = sNoise(vSnowPos.xz * 0.35) * 0.55 + sNoise(vSnowPos.xz * 1.7 + 3.0) * 0.3 + sNoise(vSnowPos.xz * 6.0) * 0.15;
        ${kind === 'road' ? `
        float u = vMapUv.x;
        float edge = max(smoothstep(0.1, 0.0, u), smoothstep(0.9, 1.0, u));
        float mid = 1.0 - smoothstep(0.0, 0.07, abs(u - 0.5));
        float between = 1.0 - smoothstep(0.0, 0.05, abs(abs(u - 0.5) - 0.25));
        float cover = clamp(edge * smoothstep(0.25, 0.55, sn + edge * 0.3) + (mid * 0.35 + between * 0.45) * smoothstep(0.45, 0.75, sn), 0.0, 1.0);` : `
        float cover = smoothstep(0.3, 0.6, sn) * 0.92;`}
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.9, 0.93, 0.98), cover);`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, 0.75, cover);`);
  };
  m.customProgramCacheKey = () => 'snow-' + kind;
}

// Rain: darker, glossy asphalt with standing puddles (mirror-like patches) and a faint sheen of running water.
function wetRoad(m, wet, night) {
  m.color.multiplyScalar(night ? 0.55 : 0.62);
  m.roughness = 0.42;
  m.envMapIntensity = night ? 2.2 : 1.6;
  m.onBeforeCompile = (sh) => {
    sh.uniforms.wetness = { value: wet };
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWetPos;')
      .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvWetPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
        uniform float wetness;
        varying vec3 vWetPos;
        float wHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float wNoise(vec2 p) {
          vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(mix(wHash(i), wHash(i + vec2(1, 0)), u.x), mix(wHash(i + vec2(0, 1)), wHash(i + vec2(1, 1)), u.x), u.y);
        }
        float puddle() {
          vec2 q = vWetPos.xz * 0.11;
          float n = wNoise(q) * 0.6 + wNoise(q * 2.7 + 4.0) * 0.3 + wNoise(q * 7.1 + 9.0) * 0.1;
          return smoothstep(0.56, 0.66, n) * wetness;
        }`)
      .replace('#include <map_fragment>', `#include <map_fragment>
        float pud = puddle();
        diffuseColor.rgb *= mix(1.0, 0.55, pud);`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, 0.03, pud);`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        normal = normalize(mix(normal, normalize(vNormal), pud * 0.9));`);
  };
  m.customProgramCacheKey = () => 'wet-road';
}
