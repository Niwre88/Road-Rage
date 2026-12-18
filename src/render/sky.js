// Sky dome with gradient, sun glow and drifting procedural clouds, plus a distant mountain ring.
import * as THREE from 'three';
import { mulberry32 } from '../core/rng.js';

export function createSky(theme, quality) {
  const sunDir = new THREE.Vector3(...theme.sun.dir).normalize();
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: {
      top: { value: new THREE.Color(theme.skyTop) },
      horizon: { value: new THREE.Color(theme.skyHorizon) },
      sunColor: { value: new THREE.Color(theme.sun.color) },
      sunDir: { value: sunDir },
      cloudAmount: { value: theme.clouds },
      sunSize: { value: theme.sunDisk },
      time: { value: 0 },
      octaves: { value: quality === 'high' ? 5 : 3 },
    },
    vertexShader: /* glsl */`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gl_Position = p.xyww;
      }`,
    fragmentShader: /* glsl */`
      uniform vec3 top, horizon, sunColor, sunDir;
      uniform float cloudAmount, time, sunSize;
      uniform int octaves;
      varying vec3 vDir;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
      }
      float fbm(vec2 p) {
        float v = 0.0, a = 0.5;
        for (int i = 0; i < 6; i++) { if (i >= octaves) break; v += a * noise(p); p *= 2.03; a *= 0.5; }
        return v;
      }
      void main() {
        vec3 d = normalize(vDir);
        float h = max(d.y, 0.0);
        vec3 col = mix(horizon, top, pow(h, 0.55));
        // below horizon: fade into horizon haze
        if (d.y < 0.0) col = horizon * 0.96;
        float sd = max(dot(d, sunDir), 0.0);
        col += sunColor * (pow(sd, 8.0) * 0.25 + pow(sd, 64.0) * 0.5) * sunSize;
        col = mix(col, vec3(1.0, 0.98, 0.92), smoothstep(0.9993, 0.9997, sd) * min(sunSize, 1.0));
        // clouds on a virtual plane
        if (d.y > 0.01) {
          vec2 uv = d.xz / (d.y + 0.08) * 1.6 + vec2(time * 0.004, time * 0.002);
          float n = fbm(uv);
          float c = smoothstep(1.0 - cloudAmount * 0.85, 1.1 - cloudAmount * 0.5, n);
          float shade = fbm(uv * 1.7 + 3.1);
          vec3 cc = mix(vec3(1.0), horizon * 0.85, shade * 0.6);
          cc += sunColor * pow(sd, 6.0) * 0.4;
          col = mix(col, cc, c * smoothstep(0.01, 0.18, d.y) * 0.92);
        }
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(4000, 32, 16), mat);
  dome.renderOrder = -10;
  dome.frustumCulled = false;
  return { mesh: dome, material: mat, sunDir };
}

// A ring of mountains far away; moves with the camera so it always stays on the horizon.
export function createMountains(theme, seed = 1) {
  const group = new THREE.Group();
  const rng = mulberry32(seed);
  const layers = [
    { r: 2600, h: theme.mesas ? 260 : 420, color: theme.mountains[0], seg: 160 },
    { r: 2000, h: theme.mesas ? 180 : 260, color: theme.mountains[1], seg: 140 },
  ];
  for (const L of layers) {
    const pos = [], col = [], idx = [];
    const base = new THREE.Color(L.color).lerp(new THREE.Color(theme.fog), L.r > 2300 ? 0.45 : 0.3);
    const snow = new THREE.Color(0xf4f7fb);
    const phase = rng() * 100;
    for (let i = 0; i <= L.seg; i++) {
      const a = (i / L.seg) * Math.PI * 2;
      let n = 0, amp = 1, f = 1;
      for (let o = 0; o < 4; o++) { n += amp * (Math.sin(a * f * 3 + phase * f) * 0.5 + 0.5) * (0.6 + 0.4 * Math.sin(a * f * 7.3 + phase)); amp *= 0.5; f *= 2.1; }
      let height = L.h * (0.25 + 0.75 * n / 1.4);
      if (theme.mesas) height = Math.round(height / (L.h * 0.35)) * L.h * 0.35 * 0.8 + L.h * 0.1;
      const x = Math.sin(a) * L.r, z = Math.cos(a) * L.r;
      pos.push(x, -60, z, x, height, z);
      const top = theme.snowCaps && height > L.h * 0.75 ? snow : base.clone().multiplyScalar(1.08);
      col.push(base.r * 0.8, base.g * 0.8, base.b * 0.8, top.r, top.g, top.b);
      if (i < L.seg) { const k = i * 2; idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.setIndex(idx);
    const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, fog: false }));
    m.frustumCulled = false;
    group.add(m);
  }
  return group;
}
