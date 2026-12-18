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
      uniform float cloudAmount, time, sunSize;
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
            vec3 cloudCol = mix(horizon * 0.72 + vec3(0.08), vec3(1.0, 0.99, 0.97), lit * 0.75);
            cloudCol += sunColor * pow(sd, 5.0) * 0.55 * (1.2 - c);
            float fade = smoothstep(0.0, 0.22, d.y);
            col = mix(col, mix(haze, cloudCol, fade * 0.85 + 0.15), c * fade * 0.95);
          }
        }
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

// Two rings of mountains with real relief, lit by the sun and faded into the haze (aerial perspective).
export function createMountains(theme, seed = 1, quality = 'high') {
  const group = new THREE.Group();
  const rng = mulberry32(seed);
  const seg = quality === 'low' ? 140 : 260;
  const layers = [
    { r: 2700, depth: 500, h: theme.mesas ? 240 : 520, color: theme.mountains[0], haze: 0.58 },
    { r: 1950, depth: 380, h: theme.mesas ? 170 : 300, color: theme.mountains[1], haze: 0.36 },
  ];
  const rows = 7;
  for (const L of layers) {
    const pos = [], col = [], idx = [];
    const base = new THREE.Color(L.color);
    const snow = new THREE.Color(0xf2f5fa);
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
        const env = Math.sin(t * Math.PI) ** 0.6;
        if (theme.mesas) height = Math.min(height, L.h * 0.55) * (n > 0.45 ? 1 : 0.35);
        height = -40 + (height + 40) * env;
        pos.push(x, height, z);
        const c = base.clone().multiplyScalar(0.85 + fbm2(x * 0.01, z * 0.01, seed + 5, 2) * 0.3);
        if (theme.snowCaps && height > L.h * 0.62) c.lerp(snow, Math.min(1, (height - L.h * 0.62) / (L.h * 0.1)));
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
    const hazeCol = new THREE.Color(theme.fog);
    m.onBeforeCompile = (sh) => {
      sh.uniforms.hazeColor = { value: hazeCol };
      sh.uniforms.hazeAmt = { value: L.haze };
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying float vH;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvH = position.y;');
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nuniform vec3 hazeColor;\nuniform float hazeAmt;\nvarying float vH;')
        .replace('#include <tonemapping_fragment>', `
          float hz = clamp(hazeAmt + (1.0 - smoothstep(-40.0, ${(L.h * 0.6).toFixed(1)}, vH)) * 0.35, 0.0, 0.95);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, hazeColor, hz);
          #include <tonemapping_fragment>`);
    };
    m.customProgramCacheKey = () => 'mountain' + L.haze;
    const mesh = new THREE.Mesh(g, m);
    mesh.frustumCulled = false;
    mesh.renderOrder = -5;
    group.add(mesh);
  }
  return group;
}
