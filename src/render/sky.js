// Sky dome (scattering-style gradient, sun with halo, lit volumetric-looking clouds) and lit distant mountain ranges.
import * as THREE from 'three';
import { mulberry32 } from '../core/rng.js';
import { fbm2 } from '../core/noise.js';

export function createSky(theme, quality) {
  const sunDir = new THREE.Vector3(...theme.sun.dir).normalize();
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: {
      top: { value: new THREE.Color(theme.skyTop) },
      horizon: { value: new THREE.Color(theme.skyHorizon) },
      haze: { value: new THREE.Color(theme.fog) },
      sunColor: { value: new THREE.Color(theme.sun.color) },
      sunDir: { value: sunDir },
      cloudAmount: { value: theme.clouds },
      sunSize: { value: theme.sunDisk },
      time: { value: 0 },
      stars: { value: theme.stars || 0 },
      moon: { value: theme.moon || 0 },
      cloudTint: { value: new THREE.Color(theme.cloudTint ?? 0xfcfbf8) },
      flash: { value: 0 },
    },
    defines: { OCTAVES: quality === 'high' ? 6 : quality === 'medium' ? 4 : 3, CLOUD_LIGHT: quality === 'low' ? 0 : 1 },
    vertexShader: /* glsl */`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gl_Position = p.xyww;
      }`,
    fragmentShader: /* glsl */`
      uniform vec3 top, horizon, haze, sunColor, sunDir;
      uniform float cloudAmount, time, sunSize, stars, moon, flash;
      uniform vec3 cloudTint;
      float hash3(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
      varying vec3 vDir;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
      }
      float fbm(vec2 p) {
        float v = 0.0, a = 0.5;
        for (int i = 0; i < OCTAVES; i++) { v += a * noise(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
        return v;
      }
      float clouds(vec2 uv) {
        vec2 w = vec2(fbm(uv * 0.5 + 3.0), fbm(uv * 0.5 + 7.0));
        float n = fbm(uv + w * 0.9);
        return smoothstep(1.0 - cloudAmount * 0.72, 1.0 - cloudAmount * 0.3, n);
      }
      void main() {
        vec3 d = normalize(vDir);
        float h = max(d.y, 0.0);
        float sd = max(dot(d, sunDir), 0.0);
        // sky gradient: deep zenith, bright horizon that turns into the haze (= fog colour)
        vec3 col = mix(horizon, top, pow(h, 0.45));
        col = mix(col, top * 0.85, smoothstep(0.5, 1.0, h) * 0.35);
        // horizon brightens towards the sun (forward scattering)
        float az = max(dot(normalize(vec3(d.x, 0.0, d.z) + 1e-4), normalize(vec3(sunDir.x, 0.0, sunDir.z) + 1e-4)), 0.0);
        col += sunColor * pow(az, 4.0) * (1.0 - h) * 0.18;
        col = mix(haze, col, smoothstep(-0.02, 0.12, d.y));
        // sun: halo + disc
        col += sunColor * (pow(sd, 6.0) * 0.18 + pow(sd, 90.0) * 0.6 + pow(sd, 900.0) * 1.2) * sunSize;
        col += vec3(6.0, 5.6, 5.0) * smoothstep(0.99955, 0.99975, sd) * min(sunSize, 1.0);
        // night: stars (round points in direction cells, twinkling) and a moon with a soft halo
        float starVis = 1.0;
        if (stars > 0.0 && d.y > 0.0) {
          vec3 cp = d * 260.0;
          vec3 cell = floor(cp);
          float hs = hash3(cell);
          if (hs > 0.985) {
            vec3 c0 = cell + 0.5 + (vec3(hash3(cell + 1.3), hash3(cell + 2.7), hash3(cell + 5.1)) - 0.5) * 0.6;
            float dd = length(cp - c0);
            float tw = 0.65 + 0.35 * sin(time * (1.5 + hs * 4.0) + hs * 40.0);
            float b = smoothstep(0.32, 0.0, dd) * (hs - 0.985) / 0.015 * tw;
            col += mix(vec3(0.75, 0.82, 1.0), vec3(1.0, 0.92, 0.8), hash3(cell + 9.0)) * b * 2.4 * stars * smoothstep(0.0, 0.25, d.y);
          }
          // faint milky band
          float band = exp(-pow(dot(d, normalize(vec3(0.3, 0.6, 0.74))) * 4.0, 2.0));
          col += vec3(0.05, 0.06, 0.09) * band * stars * (0.6 + 0.4 * noise(d.xz * 30.0 / (d.y + 0.2)));
        }
        if (moon > 0.0) {
          float md = dot(d, sunDir);
          col += vec3(0.25, 0.32, 0.5) * pow(max(md, 0.0), 40.0) * 0.35 * moon;
          float disc = smoothstep(0.99935, 0.9996, md);
          // craters: a little noise on the disc
          vec3 tang = normalize(cross(sunDir, vec3(0.0, 1.0, 0.0)));
          vec2 mp = vec2(dot(d - sunDir, tang), dot(d - sunDir, cross(tang, sunDir))) * 900.0;
          float mare = 0.78 + 0.22 * noise(mp * 0.9 + 3.0);
          col = mix(col, vec3(2.3, 2.35, 2.5) * mare, disc * moon);
        }
        // clouds on a virtual dome
        if (d.y > 0.0) {
          vec2 uv = d.xz / (d.y + 0.1) * 1.3 + vec2(time * 0.006, time * 0.003);
          float c = clouds(uv);
          if (c > 0.001) {
            #if CLOUD_LIGHT == 1
              // light marching one step towards the sun → darker cloud bellies, bright rims
              float cs = clouds(uv + sunDir.xz * 0.12);
              float lit = clamp(1.0 - (cs - c) * 2.2, 0.35, 1.15);
            #else
              float lit = 0.9;
            #endif
            vec3 cloudCol = mix(horizon * 0.72 + cloudTint * 0.08, cloudTint, lit * 0.75);
            cloudCol += sunColor * pow(sd, 5.0) * 0.55 * (1.2 - c);
            float fade = smoothstep(0.0, 0.22, d.y);
            col = mix(col, mix(haze, cloudCol, fade * 0.85 + 0.15), c * fade * 0.95);
          }
          // overcast (rain, storm): the closed cloud deck gets structure — dark rolling bellies, brighter gaps
          // and fast low scud — instead of a flat grey sheet
          float over = smoothstep(0.85, 1.12, cloudAmount);
          if (over > 0.0) {
            vec2 ou = uv * 0.55 + vec2(time * 0.012, time * 0.004);
            float b = fbm(ou + vec2(fbm(ou * 0.7 + 4.0), fbm(ou * 0.7 + 8.0)) * 1.3);
            float scud = fbm(uv * 2.6 + vec2(time * 0.05, 2.0));
            float shade = mix(0.55, 1.18, smoothstep(0.25, 0.8, b));
            shade *= mix(1.0, 0.82, smoothstep(0.5, 0.75, scud));
            float fade2 = smoothstep(0.0, 0.3, d.y);
            col = mix(col, col * shade, over * fade2);
          }
        }
        col += vec3(0.75, 0.8, 1.0) * flash * (0.35 + 0.65 * smoothstep(-0.05, 0.4, d.y));
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(4000, 48, 24), mat);
  dome.renderOrder = -10;
  dome.frustumCulled = false;
  return { mesh: dome, material: mat, sunDir };
}

// Value noise for the mountain shader (local xz of the ring, which follows the camera).
const MOUNTAIN_NOISE = `
  float mHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float mNoise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mHash(i), mHash(i + vec2(1.0, 0.0)), f.x), mix(mHash(i + vec2(0.0, 1.0)), mHash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float mFbm(vec2 p) {
    float a = 0.5, s = 0.0;
    for (int k = 0; k < 4; k++) { float n = mNoise(p); s += a * (1.0 - abs(n * 2.0 - 1.0)); p = p * 2.07 + vec2(13.1, 7.7); a *= 0.5; }
    return s;
  }`;

// Three rings of mountains with real relief (far range, near range, wooded foothills), lit by the sun
// and faded into the haze (aerial perspective). Per pixel: ridged bump detail, rock on steep flanks,
// vegetation on gentle slopes, snow that follows the terrain, strata in the desert.
export function createMountains(theme, seed = 1, quality = 'high') {
  const group = new THREE.Group();
  const rng = mulberry32(seed);
  const seg = quality === 'low' ? 160 : 400;
  const layers = [
    { r: 2700, depth: 500, h: theme.mesas ? 240 : 520, color: theme.mountains[0], haze: 0.42, rows: quality === 'low' ? 7 : 12 },
    { r: 1950, depth: 380, h: theme.mesas ? 170 : 300, color: theme.mountains[1], haze: 0.17, rows: quality === 'low' ? 7 : 11 },
  ];
  if (quality !== 'low' && !theme.city) {
    const foot = new THREE.Color(theme.far).lerp(new THREE.Color(theme.mountains[1]), 0.35).getHex();
    layers.push({ r: 1350, depth: 320, h: theme.mesas ? 90 : 120, color: foot, haze: 0.2, rows: 9, foot: true });
  }
  for (const L of layers) {
    const rows = L.rows;
    const pos = [], col = [], idx = [];
    const base = new THREE.Color(L.color);
    const phase = rng() * 1000;
    for (let i = 0; i <= seg; i++) {
      const a = (i / seg) * Math.PI * 2;
      for (let r = 0; r < rows; r++) {
        const t = r / (rows - 1);
        const rad = L.r + t * L.depth;
        const x = Math.sin(a) * rad, z = Math.cos(a) * rad;
        // ridged noise for alpine crests, a smooth envelope across the band
        let n = fbm2(x * 0.0016 + phase, z * 0.0016, seed, 5);
        let ridge = 1 - Math.abs(n * 2 - 1);
        ridge = ridge * ridge;
        let height = L.h * (0.15 + 0.95 * ridge * (0.55 + 0.45 * fbm2(x * 0.0005, z * 0.0005 + phase, seed + 3, 2)));
        if (L.foot) height = L.h * (0.2 + 0.8 * fbm2(x * 0.003 + phase, z * 0.003, seed + 9, 3));
        const env = Math.sin(t * Math.PI) ** 0.6;
        if (theme.mesas) height = Math.min(height, L.h * 0.55) * (n > 0.45 ? 1 : 0.35);
        height = -40 + (height + 40) * env;
        pos.push(x, height, z);
        const c = base.clone().multiplyScalar(0.85 + fbm2(x * 0.01, z * 0.01, seed + 5, 2) * 0.3);
        col.push(c.r, c.g, c.b);
      }
      if (i < seg) for (let r = 0; r < rows - 1; r++) {
        const k = i * rows + r, k2 = k + rows;
        idx.push(k, k + 1, k2, k + 1, k2 + 1, k2);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    const m = new THREE.MeshLambertMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide });
    // aerial perspective: distant rock takes the haze colour with a touch of sky blue
    const hazeCol = new THREE.Color(theme.fog).lerp(new THREE.Color(theme.skyTop), theme.night || theme.fogDense ? 0 : 0.18);
    const green = !theme.mesas && !theme.snow && !theme.night;
    const kind = theme.mesas ? 'desert' : green ? 'green' : 'plain';
    // the strong sun would wash the rock out to white under ACES: darker albedo, snow stays bright
    const dim = theme.night ? 0.9 : theme.mesas ? 0.78 : theme.snow ? 0.8 : 0.62;
    m.onBeforeCompile = (sh) => {
      sh.uniforms.hazeColor = { value: hazeCol };
      sh.uniforms.hazeAmt = { value: theme.fogDense ? 0.96 : L.haze };   // dense fog swallows the far ranges
      sh.uniforms.snowCol = { value: new THREE.Color(theme.night ? 0x3a4458 : 0xf2f5fa) };
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vLP;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvLP = position;');
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nuniform vec3 hazeColor;\nuniform float hazeAmt;\nuniform vec3 snowCol;\nvarying vec3 vLP;\n' + MOUNTAIN_NOISE)
        .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
          {
            vec2 mp = vLP.xz * ${L.foot ? '0.02' : '0.009'};
            float e = 0.06;
            float b0 = mFbm(mp), bx = mFbm(mp + vec2(e, 0.0)), bz = mFbm(mp + vec2(0.0, e));
            vec3 wn = inverseTransformDirection(normal, viewMatrix);
            float slope0 = 1.0 - abs(wn.y);
            wn = normalize(wn - vec3(bx - b0, 0.0, bz - b0) * ${L.foot ? '4.0' : '7.0'} * (0.4 + slope0));
            normal = normalize((viewMatrix * vec4(wn, 0.0)).xyz);
            float slope = 1.0 - abs(wn.y);
            float hN = vLP.y / ${L.h.toFixed(1)};
            ${kind === 'green' ? `
            float veg = (1.0 - smoothstep(0.18, 0.5, slope)) * (1.0 - smoothstep(${L.foot ? '0.9, 1.3' : '0.3, 0.6'}, hN + (b0 - 0.5) * 0.3));
            diffuseColor.rgb *= mix(vec3(1.0), vec3(0.72, 0.9, 0.66), veg * ${L.foot ? '0.9' : '0.6'});` : ''}
            ${kind === 'desert' ? `
            diffuseColor.rgb *= 0.88 + 0.16 * sin(vLP.y * 0.16 + b0 * 4.0) + 0.06 * sin(vLP.y * 0.53);` : ''}
            diffuseColor.rgb *= mix(1.0, 0.74, smoothstep(0.35, 0.75, slope)) * (0.86 + 0.28 * b0) * ${dim.toFixed(2)};
            ${theme.snowCaps && !L.foot ? `
            float sn = smoothstep(0.5, 0.62, hN + (b0 - 0.5) * 0.35) * (1.0 - smoothstep(0.42, 0.68, slope));
            diffuseColor.rgb = mix(diffuseColor.rgb, snowCol, sn);` : ''}
          }`)
        .replace('#include <tonemapping_fragment>', `
          float hz = clamp(hazeAmt + (1.0 - smoothstep(-40.0, ${(L.h * 0.6).toFixed(1)}, vLP.y)) * 0.25, 0.0, 0.95);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, hazeColor, hz);
          #include <tonemapping_fragment>`);
    };
    m.customProgramCacheKey = () => 'mountain2|' + (theme.fogDense ? 'fd' : '') + L.haze + kind + dim + (theme.snowCaps ? 's' : '') + (L.foot ? 'f' : '');
    const mesh = new THREE.Mesh(g, m);
    mesh.frustumCulled = false;
    mesh.renderOrder = -5;
    group.add(mesh);
  }
  return group;
}
