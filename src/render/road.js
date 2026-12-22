// Road ribbon, gravel verge and the rolling terrain on both sides, built in chunks along the track.
import * as THREE from 'three';
import { fbm2 } from '../core/noise.js';
import { asphaltTexture, grassTexture, dirtTexture, rockTexture, waterNormalTexture } from './textures.js';

export const VERGE = 2.2;
const ROWS = [0, 1.5, 3.5, 6, 10, 16, 25, 38, 56, 80, 115, 160, 220, 300, 420];
const CHUNK = 64; // samples per chunk
const smoothstep = (a, b, t) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); };

// Ground beside the road. Two rules keep it honest:
//  * Heights come from world space: hills grow with the distance to the NEAREST stretch of road
//    (not just the stretch whose strip a point belongs to), and the base level blends towards that
//    road's height. Where two stretches' strips overlap they therefore agree, and no hill rises
//    onto another stretch of road.
//  * Things standing on the ground (trees, houses, grass, crowds) use height(), which follows the
//    triangles that are actually drawn (same rows and columns as the mesh), so nothing floats
//    or sinks on a slope. The mesh itself is built from rawHeight().
export function createTerrainModel(track, theme, seed, quality = 'high') {
  const n = track.count;
  const tStep = quality === 'low' ? 3 : 2;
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

  // --- road proximity field (world grid): distance to the nearest road centre + blended road height
  const C = 6, R = 160;
  let x0 = Infinity, z0 = Infinity, x1 = -Infinity, z1 = -Infinity;
  const pts = [];
  for (let s = 0; s <= track.length; s += 4) {
    track.sample(s, tmp);
    pts.push(tmp.x, tmp.z, tmp.y);
    x0 = Math.min(x0, tmp.x); x1 = Math.max(x1, tmp.x); z0 = Math.min(z0, tmp.z); z1 = Math.max(z1, tmp.z);
  }
  x0 -= R + C; z0 -= R + C;
  const gw = Math.ceil((x1 + R + C - x0) / C) + 1, gh = Math.ceil((z1 + R + C - z0) / C) + 1;
  const dist = new Float32Array(gw * gh).fill(R);
  const sumW = new Float32Array(gw * gh), sumY = new Float32Array(gw * gh);
  const rc = Math.ceil(R / C);
  for (let k = 0; k < pts.length; k += 3) {
    const px = pts[k], pz = pts[k + 1], py = pts[k + 2];
    const cx = Math.round((px - x0) / C), cz = Math.round((pz - z0) / C);
    for (let gz = Math.max(0, cz - rc); gz <= Math.min(gh - 1, cz + rc); gz++) {
      const dz = z0 + gz * C - pz;
      for (let gx = Math.max(0, cx - rc); gx <= Math.min(gw - 1, cx + rc); gx++) {
        const dx = x0 + gx * C - px;
        const d = Math.sqrt(dx * dx + dz * dz);
        if (d >= R) continue;
        const j = gz * gw + gx;
        if (d < dist[j]) dist[j] = d;
        const q = d / 25, wgt = 1 / (1 + q * q * q * q);
        sumW[j] += wgt; sumY[j] += wgt * py;
      }
    }
  }
  const field = (x, z, out) => {
    const fx = Math.min(gw - 1.001, Math.max(0, (x - x0) / C)), fz = Math.min(gh - 1.001, Math.max(0, (z - z0) / C));
    const ix = Math.floor(fx), iz = Math.floor(fz), tx = fx - ix, tz = fz - iz;
    const j = iz * gw + ix;
    const lerp2 = (a) => (a[j] * (1 - tx) + a[j + 1] * tx) * (1 - tz) + (a[j + gw] * (1 - tx) + a[j + gw + 1] * tx) * tz;
    out.d = lerp2(dist);
    const sw = lerp2(sumW);
    out.w = sw;
    out.y = sw > 1e-4 ? lerp2(sumY) / sw : NaN;
    return out;
  };

  function clampLateral(i, lat) {
    const lim = lat > 0 ? limPos[Math.min(n - 1, Math.max(0, i))] : limNeg[Math.min(n - 1, Math.max(0, i))];
    return Math.sign(lat) * Math.min(Math.abs(lat), lim);
  }

  const p = {}, f = {};
  function rawHeight(s, lat) {
    const roadY = track.sample(s, tmp).y;
    const dOwn = Math.abs(lat) - (hw + VERGE);
    if (dOwn <= 0) return roadY - 0.08 - Math.max(0, Math.abs(lat) - hw) * 0.05;
    track.toWorld(s, lat, p);
    field(p.x, p.z, f);
    // distance to the edge of whichever stretch of road is nearest
    const d = Math.min(dOwn, f.d - (hw + VERGE));
    // base level: own road close by, the blended height of all nearby road further out
    const base = Number.isFinite(f.y) ? roadY + (f.y - roadY) * smoothstep(12, 90, dOwn) : roadY;
    const ditch = -0.75 * Math.exp(-((d - 2.4) ** 2) / 2.5);
    const n1 = fbm2(p.x * theme.hillScale, p.z * theme.hillScale, seed, 4);
    const n2 = fbm2(p.x * 0.02, p.z * 0.02, seed + 9, 2);
    let y = base - 0.2 + ditch + ((n1 - 0.28) * theme.hills + (n2 - 0.5) * 2.5) * smoothstep(5, 110, d) + smoothstep(0, 6, d) * 0.4;
    if (d <= 0) y -= 1.2;   // under another stretch's road surface: keep well below it
    if (water && Math.sign(lat) === water.side) {
      // slope down to a flat beach a little above the water, then the seabed drops away
      y = y + (water.level + 0.9 - y) * smoothstep(6, 30, dOwn);
      y = y + (water.level - 7 - y) * smoothstep(38, 70, dOwn);
    }
    return y;
  }

  // Height of the drawn ground mesh at (s, lat): same columns (every tStep samples, chunk ends
  // included) and rows (ROWS, clamped like the mesh), bilinear between the four corner heights.
  function columnsAround(fi) {
    const c0 = Math.floor(fi / CHUNK) * CHUNK, c1 = Math.min(n - 1, c0 + CHUNK);
    let i0 = c0 + Math.floor((fi - c0) / tStep) * tStep;
    i0 = Math.min(i0, c1);
    const i1 = Math.min(i0 + tStep, c1);
    return [i0, i1];
  }
  const colCache = new Array(n * 2);
  function column(i, side) {
    const key = i * 2 + (side > 0 ? 1 : 0);
    let c = colCache[key];
    if (!c) {
      const s = Math.min(i * track.step, track.length);
      const L = new Float32Array(ROWS.length), H = new Float32Array(ROWS.length);
      for (let r = 0; r < ROWS.length; r++) {
        L[r] = Math.abs(clampLateral(i, side * (hw + VERGE + ROWS[r])));
        H[r] = rawHeight(s, side * L[r]);
      }
      c = colCache[key] = { L, H };
    }
    return c;
  }
  // row interval containing absLat in a column → [r, v] with v the fraction towards row r + 1
  function rowOf(c, absLat) {
    const { L } = c;
    if (absLat <= L[0]) return [0, 0];
    for (let r = 1; r < ROWS.length; r++) {
      if (absLat <= L[r]) {
        const span = L[r] - L[r - 1];
        return [r - 1, span < 1e-3 ? 1 : (absLat - L[r - 1]) / span];
      }
    }
    return [ROWS.length - 2, 1];
  }
  function height(s, lat) {
    if (Math.abs(lat) <= hw + VERGE) return rawHeight(s, lat);
    const fi = Math.min(n - 1, Math.max(0, s / track.step));
    const [i0, i1] = columnsAround(fi);
    const side = lat < 0 ? -1 : 1, a = Math.abs(lat);
    const c0 = column(i0, side), c1 = column(i1, side);
    const [r0, v0] = rowOf(c0, a), [r1, v1] = rowOf(c1, a);
    const u = i1 === i0 ? 0 : Math.min(1, Math.max(0, (fi - i0) / (i1 - i0)));
    if (r0 !== r1) {   // clamped rows differ between the columns: plain blend
      const h0 = c0.H[r0] + (c0.H[r0 + 1] - c0.H[r0]) * v0, h1 = c1.H[r1] + (c1.H[r1 + 1] - c1.H[r1]) * v1;
      return h0 + (h1 - h0) * u;
    }
    // triangles as in the mesh: right side split along (col i0, row r+1)–(col i1, row r),
    // left side along (col i0, row r)–(col i1, row r+1)
    const v = v0 + (v1 - v0) * u;
    const h00 = c0.H[r0], h01 = c0.H[r0 + 1], h10 = c1.H[r0], h11 = c1.H[r0 + 1];
    if (side > 0) {
      if (u + v <= 1) return h00 + u * (h10 - h00) + v * (h01 - h00);
      return h11 + (1 - u) * (h01 - h11) + (1 - v) * (h10 - h11);
    }
    if (u >= v) return h00 + u * (h10 - h00) + v * (h11 - h10);
    return h00 + v * (h01 - h00) + u * (h11 - h01);
  }
  return { height, rawHeight, column, clampLateral, water, minY, seed, tStep };
}

export function buildRoad(track, theme, terrain, renderer, quality) {
  const group = new THREE.Group();
  // yellow centre lines on the desert and coast roads, white European markings elsewhere
  const asphalt = asphaltTexture(renderer, track.halfWidth, quality === 'high' ? 1024 : 512, theme.mesas || theme.id === 'coast' ? 'yellow' : 'white');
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
  const terrainMat = terrainMaterial(grass, dirt, rock, quality, theme, terrain.water);
  const hw = track.halfWidth;
  const n = track.count;
  const tmp = {}, w = {};
  const grassCols = theme.grass.map((c) => new THREE.Color(c));
  const farCol = new THREE.Color(theme.far);
  // inverse of the mean grass colour → vertex tints become relative to the texture
  const meanGrass = grassCols.reduce((a, c) => a.add(c), new THREE.Color(0, 0, 0)).multiplyScalar(1 / grassCols.length);
  const grassInv = new THREE.Color(1 / Math.max(0.05, meanGrass.r), 1 / Math.max(0.05, meanGrass.g), 1 / Math.max(0.05, meanGrass.b));
  const tStep = terrain.tStep;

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
          const y = terrain.column(ii, side).H[ROWS.indexOf(d)];
          tp.push(w.x, y, w.z);
          tuv.push(w.x / 4, w.z / 4);
          // colour: grass patches, fields far away, blend into haze colour
          const pn = fbm2(w.x * 0.012, w.z * 0.012, terrain.seed + 3, 3);
          const col = grassCols[Math.min(grassCols.length - 1, Math.floor(pn * grassCols.length * 1.2))].clone();
          const dd = Math.abs(lat) - hw - VERGE;
          // grass texture carries the colour: the tint is a gentle variation around white
          const tint = col.clone().multiply(grassInv);
          const haze = smoothstep(120, 420, dd) * 0.6;
          tint.lerp(farCol.clone().multiply(grassInv), haze);
          const v = 0.9 + fbm2(w.x * 0.06, w.z * 0.06, 77, 2) * 0.2;
          tc.push(tint.r * v, tint.g * v, tint.b * v);
          // dirt near the verge and in random patches
          const patch = smoothstep(0.66, 0.78, fbm2(w.x * 0.03, w.z * 0.03, terrain.seed + 11, 3));
          // x = rock (set from the slope below), y = dirt, z = may be a field, w = haze
          tsp.push(0, Math.max(dd < 1.6 ? 0.85 : dd < 3.5 ? 0.35 : 0, patch * 0.8), smoothstep(14, 26, dd), haze);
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
    tg.setAttribute('splat', new THREE.Float32BufferAttribute(tsp, 4));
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
    const wm = new THREE.MeshStandardMaterial({ color: new THREE.Color(terrain.water.color).multiplyScalar(0.55), roughness: 0.12, metalness: 0.0, normalMap: wn, normalScale: new THREE.Vector2(0.3, 0.3), envMapIntensity: 0.25 });
    wn.repeat.set(160, 160);
    waterShader(wm, theme);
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
    water.material.userData.uT.value = wt;
  } };
}

// Sea surface: three normal layers at different scales drifting in different directions (no visible
// tiling), a Fresnel blend toward the sky colour of the reflected direction (dark water looking down from
// the cliffs, bright toward the horizon) and a sharp sun glitter path.
function waterShader(m, theme) {
  const uT = { value: 0 };
  m.userData.uT = uT;
  const sd = new THREE.Vector3(...(theme.sun ? theme.sun.dir : [0.3, 0.7, -0.6])).normalize();
  const glint = theme.night ? 0.25 : theme.wet || theme.fogDense ? 0.15 : 1;
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uT = uT;
    sh.uniforms.uSkyTop = { value: new THREE.Color(theme.skyTop) };
    sh.uniforms.uHorizon = { value: new THREE.Color(theme.skyHorizon) };
    sh.uniforms.uSunDir = { value: sd };
    sh.uniforms.uSunCol = { value: new THREE.Color(theme.sun ? theme.sun.color : 0xffffff).multiplyScalar(glint) };
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uT;\nuniform vec3 uSkyTop, uHorizon, uSunDir, uSunCol;')
      .replace('vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;', `
        vec3 nA = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
        vec3 nB = texture2D( normalMap, vNormalMapUv * 0.31 + vec2( uT * 0.0031, -uT * 0.0047 ) ).xyz * 2.0 - 1.0;
        vec3 nC = texture2D( normalMap, vNormalMapUv * 2.7 + vec2( -uT * 0.019, uT * 0.011 ) ).xyz * 2.0 - 1.0;
        // calmer far away: the fine layer fades with distance, which also hides aliasing
        float wFar = smoothstep( 60.0, 600.0, length( vViewPosition ) );
        vec3 mapN = vec3( nA.xy * 0.8 + nB.xy * 1.2 + nC.xy * 0.6 * ( 1.0 - wFar ), 1.0 );
        mapN.xy *= 1.0 - wFar * 0.3;`)
      .replace('#include <opaque_fragment>', `#include <opaque_fragment>
        {
          vec3 V = normalize( vViewPosition );
          float fr = 0.03 + 0.6 * pow( 1.0 - saturate( dot( normal, V ) ), 4.0 );
          vec3 refl = reflect( -V, normal );
          vec3 rw = ( vec4( refl, 0.0 ) * viewMatrix ).xyz;
          vec3 skyC = mix( uHorizon, uSkyTop, 0.45 + 0.55 * pow( saturate( rw.y ), 0.5 ) );
          gl_FragColor.rgb = mix( gl_FragColor.rgb, skyC, fr );
          vec3 sunV = normalize( ( viewMatrix * vec4( uSunDir, 0.0 ) ).xyz );
          float g = pow( saturate( dot( refl, sunV ) ), 900.0 ) * 9.0 + pow( saturate( dot( refl, sunV ) ), 60.0 ) * 0.35;
          gl_FragColor.rgb += uSunCol * g;
        }`)
      // the open sea keeps a little more of its colour through the haze than the land does
      .replace('#include <fog_fragment>', THREE.ShaderChunk.fog_fragment.replace('fogColor, fogFactor )', 'fogColor, fogFactor * 0.75 )'));
  };
  m.customProgramCacheKey = () => 'sea';
}

// Ground shader: grass at two scales (anti-tiling) blended with dirt and rock by a per-vertex splat
// (x = rock, y = dirt, z = field allowed, w = haze). On top, per pixel in world space: large dry/lush
// zones so meadows are not one flat green, and crop fields with sharp edges and furrows.
const FIELD_COLS = [0xc9b14a, 0x8a6a38, 0x6f9a38, 0xb8a050, 0x4e7a2a, 0xa07c46];
function terrainMaterial(grass, dirt, rock, quality, theme = {}, water = null) {
  const m = new THREE.MeshStandardMaterial({ map: grass.map, normalMap: quality === 'low' ? null : grass.normalMap, normalScale: new THREE.Vector2(0.8, 0.8), roughness: 1, metalness: 0, vertexColors: true });
  const macro = theme.snow ? 0.3 : theme.id === 'desert' ? 0.55 : theme.id === 'city' ? 0.6 : 1;
  m.onBeforeCompile = (sh) => {
    sh.uniforms.dirtMap = { value: dirt.map };
    sh.uniforms.rockMap = { value: rock.map };
    sh.uniforms.fieldCols = { value: FIELD_COLS.map((c) => new THREE.Color(c)) };
    sh.uniforms.cropAmt = { value: theme.crops || 0 };
    sh.uniforms.macroAmt = { value: macro };
    sh.uniforms.wetAmt = { value: theme.wet ? 1 : 0 };
    sh.uniforms.waterLvl = { value: water ? water.level : -1e6 };
    sh.uniforms.farCol = { value: new THREE.Color(theme.far || 0x607050) };
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec4 splat;\nvarying vec4 vSplat;\nvarying vec3 vWP;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvSplat = splat;\nvWP = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
        uniform sampler2D dirtMap;
        uniform sampler2D rockMap;
        uniform vec3 fieldCols[6];
        uniform float cropAmt;
        uniform float macroAmt;
        uniform vec3 farCol;
        uniform float wetAmt;
        uniform float waterLvl;
        varying vec4 vSplat;
        varying vec3 vWP;
        float tHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float tNoise(vec2 p) {
          vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(tHash(i), tHash(i + vec2(1.0, 0.0)), f.x), mix(tHash(i + vec2(0.0, 1.0)), tHash(i + vec2(1.0, 1.0)), f.x), f.y);
        }`)
      .replace('#include <map_fragment>', `
        vec2 wp = vWP.xz;
        vec3 gA = texture2D(map, vMapUv).rgb;
        vec3 gB = texture2D(map, vMapUv * 0.29 + vec2(0.37, 0.11)).rgb;
        vec3 grassC = mix(gA, gB, 0.45) * vColor.rgb;
        // dry and lush zones at two scales, plus a fine mottling
        float m1 = tNoise(wp * 0.011) * 0.62 + tNoise(wp * 0.047 + 5.3) * 0.38;
        float m2 = tNoise(wp * 0.19 + 17.0);
        vec3 macroT = mix(vec3(0.8, 0.95, 0.78), vec3(1.16, 1.07, 0.78), smoothstep(0.32, 0.74, m1));
        macroT *= 0.9 + 0.2 * m2;
        grassC *= mix(vec3(1.0), macroT, macroAmt * (1.0 - vSplat.w));
        // crop fields: cells in world space, each with its own crop and furrow direction
        if (cropAmt > 0.0 && vSplat.z > 0.01) {
          vec2 cs = vec2(70.0, 55.0);
          vec2 cell = floor(wp / cs), inC = wp / cs - cell;
          float h = tHash(cell + 3.1);
          if (h < cropAmt) {
            int k = int(mod(floor(h * 97.0), 6.0));
            vec3 fc = fieldCols[k];
            float along = tHash(cell + 9.7) > 0.5 ? wp.x : wp.y;
            float rows = 0.5 + 0.5 * sin(along * 3.93);
            rows = mix(rows, 0.5, clamp(fwidth(along) * 0.9, 0.0, 1.0));
            fc *= 0.8 + 0.3 * rows;
            fc *= 0.88 + 0.24 * tNoise(wp * 0.08 + h * 40.0);
            fc *= 0.85 + 0.3 * dot(gA, vec3(0.3, 0.59, 0.11)) / max(0.05, dot(mix(gA, gB, 0.5), vec3(0.3, 0.59, 0.11)));
            float e = min(min(inC.x, 1.0 - inC.x) * cs.x, min(inC.y, 1.0 - inC.y) * cs.y);
            fc = mix(fc, farCol, vSplat.w);
            grassC = mix(grassC, fc, vSplat.z * smoothstep(1.2, 2.6, e));
          }
        }
        vec3 dirtC = texture2D(dirtMap, vMapUv * 1.3).rgb;
        vec3 rockC = texture2D(rockMap, vMapUv * 0.6).rgb;
        vec3 groundC = mix(grassC, dirtC, clamp(vSplat.y, 0.0, 1.0));
        groundC = mix(groundC, rockC, clamp(vSplat.x, 0.0, 1.0));
        diffuseColor.rgb *= groundC;
        // soaked ground: darker, a little less saturated
        float wl = dot(diffuseColor.rgb, vec3(0.3, 0.55, 0.15));
        diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(wl), diffuseColor.rgb, 0.85) * 0.7, wetAmt);
        // beach along the waterline: dry sand, a dark wet band where the waves reach, ripples of drift
        if (waterLvl > -1e5) {
          float hw = vWP.y - waterLvl + (tNoise(vWP.xz * 0.08) - 0.5) * 1.6;
          float beach = 1.0 - smoothstep(2.2, 3.6, hw);
          float grain = 0.88 + 0.24 * tNoise(vWP.xz * 1.7) + 0.06 * sin(vWP.x * 1.3 + vWP.z * 0.7 + tNoise(vWP.xz * 0.3) * 6.0);
          vec3 sand = vec3(0.84, 0.76, 0.58) * grain;
          sand = mix(sand, vec3(0.5, 0.45, 0.36) * grain, 1.0 - smoothstep(0.1, 0.9, hw));
          sand = mix(sand, vec3(0.92, 0.93, 0.9), smoothstep(0.05, 0.0, abs(hw - 0.12)) * 0.6);   // foam line
          diffuseColor.rgb = mix(diffuseColor.rgb, sand, beach);
        }`)
      .replace('#include <color_fragment>', '');
  };
  m.customProgramCacheKey = () => 'terrain-splat2|' + macro + '|' + (theme.crops || 0);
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
