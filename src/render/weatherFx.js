// Weather and night effects: GPU rain streaks around the camera, splashes on the asphalt, street lamps with
// light pools, glow sprites for head/tail lights, a real headlight for the player and lightning.
import * as THREE from 'three';
import { mulberry32 } from '../core/rng.js';

const glowTextures = {};
// Soft round glow (for lamps and lights) or a forward light cone on the road (headlight beam).
export function glowTexture(kind = 'dot') {
  if (kind === 'disc') return glowTexture('dot');
  if (glowTextures[kind]) return glowTextures[kind];
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  if (kind === 'dot' || kind === 'disc') {
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.12, 'rgba(255,255,255,0.75)');
    g.addColorStop(0.35, 'rgba(255,255,255,0.18)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
  } else if (kind === 'pool') {
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,0.85)'); g.addColorStop(0.45, 'rgba(255,255,255,0.32)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
  } else if (kind === 'beam') {
    // apex at the bottom centre (the lamp), widening and fading towards the top
    const img = ctx.createImageData(128, 128);
    for (let y = 0; y < 128; y++) {
      const t = 1 - y / 127;             // 0 at the lamp, 1 far away
      for (let x = 0; x < 128; x++) {
        const u = (x - 63.5) / 63.5;
        const half = 0.12 + t * 0.88;
        const across = Math.max(0, 1 - Math.pow(Math.abs(u) / half, 2));
        const along = Math.pow(Math.sin(Math.min(1, t * 1.25) * Math.PI * 0.5), 0.6) * Math.pow(1 - t, 1.4);
        const a = Math.min(1, across * along * 1.6);
        const i = (y * 128 + x) * 4;
        img.data[i] = img.data[i + 1] = img.data[i + 2] = 255; img.data[i + 3] = Math.round(a * 255);
      }
    }
    ctx.putImageData(img, 0, 0);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.userData.shared = true;
  glowTextures[kind] = t;
  return t;
}

const glowMats = new Map();
// Shared additive materials; colour is HDR so bloom picks it up.
export function glowMaterial(color, strength = 1, kind = 'dot', depthTest = true) {
  const key = `${color}|${strength}|${kind}|${depthTest}`;
  if (glowMats.has(key)) return glowMats.get(key);
  const opts = { map: glowTexture(kind), color: new THREE.Color(color).multiplyScalar(strength), transparent: true, depthWrite: false, depthTest, blending: THREE.AdditiveBlending, toneMapped: false };
  const m = kind === 'dot' ? new THREE.SpriteMaterial(opts)
    : kind === 'disc' ? new THREE.MeshBasicMaterial({ ...opts, side: THREE.FrontSide })
    : new THREE.MeshBasicMaterial({ ...opts, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
  m.userData.shared = true;
  glowMats.set(key, m);
  return m;
}

// ---------- rain ----------
export function createRain(quality, heavy = false, night = false) {
  const n = Math.round((quality === 'high' ? 9000 : quality === 'medium' ? 5000 : 2200) * (heavy ? 1.3 : 1));
  const seeds = new Float32Array(n * 2 * 3);
  const ends = new Float32Array(n * 2);
  const rng = mulberry32(99);
  for (let i = 0; i < n; i++) {
    const x = rng(), y = rng(), z = rng();
    for (let k = 0; k < 2; k++) {
      seeds.set([x, y, z], (i * 2 + k) * 3);
      ends[i * 2 + k] = k;
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(seeds, 3));
  geo.setAttribute('end', new THREE.BufferAttribute(ends, 1));
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false,
    uniforms: {
      time: { value: 0 }, cam: { value: new THREE.Vector3() }, camVel: { value: new THREE.Vector3() },
      box: { value: new THREE.Vector3(36, 20, 36) }, fall: { value: heavy ? 13 : 11 },
      wind: { value: new THREE.Vector3(1.2, 0, 0.6) },
      color: { value: new THREE.Color(night ? 0x6d7a8c : 0xc4ccd6) },
      opacity: { value: night ? 0.42 : 0.34 }, flash: { value: 0 },
    },
    vertexShader: /* glsl */`
      attribute float end;
      uniform float time, fall;
      uniform vec3 cam, camVel, box, wind;
      varying float vA;
      void main() {
        vec3 sd = position;
        float sp = fall * (0.85 + fract(sd.x * 13.7) * 0.3);
        vec3 p = sd * box + wind * time - vec3(0.0, sp * time, 0.0);
        vec3 rel = mod(p - cam + box * 0.5, box) - box * 0.5;
        rel.y += 3.0;   // more rain in front of / below the eye than far above
        vec3 v = vec3(wind.x, -sp, wind.z) - camVel;
        float vl = length(v);
        vec3 wp = cam + rel + (v / vl) * min(2.4, 0.03 * vl + 0.25) * end;
        vec4 mv = viewMatrix * vec4(wp, 1.0);
        gl_Position = projectionMatrix * mv;
        float d = length(rel);
        vA = smoothstep(box.x * 0.5, box.x * 0.2, d) * smoothstep(0.4, 1.6, -mv.z) * mix(1.0, 0.25, end);
      }`,
    fragmentShader: /* glsl */`
      uniform vec3 color;
      uniform float opacity, flash;
      varying float vA;
      void main() {
        gl_FragColor = vec4(color * (1.0 + flash * 2.5), opacity * vA);
        #include <colorspace_fragment>
      }`,
  });
  const lines = new THREE.LineSegments(geo, mat);
  lines.frustumCulled = false;
  lines.renderOrder = 5;
  const last = new THREE.Vector3();
  let first = true;
  return {
    mesh: lines,
    update(dt, camera, flash = 0) {
      const u = mat.uniforms;
      u.time.value += dt;
      if (!first && dt > 0) {
        const v = camera.position.clone().sub(last).divideScalar(dt);
        if (v.length() < 200) u.camVel.value.lerp(v, Math.min(1, dt * 8));
      }
      first = false;
      last.copy(camera.position);
      u.cam.value.copy(camera.position);
      u.flash.value = flash;
    },
    dispose() { geo.dispose(); mat.dispose(); },
  };
}

// Little rings of spray where drops hit the asphalt near the camera.
export function createSplashes(track, quality) {
  const n = quality === 'high' ? 260 : quality === 'medium' ? 150 : 70;
  const pos = new Float32Array(n * 3), life = new Float32Array(n);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('life', new THREE.BufferAttribute(life, 1));
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: true,
    uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { scale: { value: 300 }, color: { value: new THREE.Color(0xdfe6ee) } }]),
    vertexShader: /* glsl */`
      attribute float life;
      uniform float scale;
      varying float vL;
      #include <fog_pars_vertex>
      void main() {
        vL = life;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = scale * (0.05 + (1.0 - life) * 0.11) / -mvPosition.z;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,
    fragmentShader: /* glsl */`
      uniform vec3 color;
      varying float vL;
      #include <fog_pars_fragment>
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        c.y *= 2.2;   // squashed ring = lying on the road
        float r = length(c);
        float ring = smoothstep(0.5, 0.36, r) * smoothstep(0.18, 0.34, r);
        if (ring < 0.01) discard;
        gl_FragColor = vec4(color, ring * vL * 0.5);
        #include <fog_fragment>
      }`,
  });
  const pts = new THREE.Points(geo, mat);
  pts.frustumCulled = false;
  const rng = mulberry32(7);
  const w = {};
  const slot = Array.from({ length: n }, () => ({ t: rng(), max: 0.18 + rng() * 0.2 }));
  return {
    mesh: pts,
    update(dt, focusS, viewportH) {
      mat.uniforms.scale.value = viewportH * 0.9;
      for (let i = 0; i < n; i++) {
        const sl = slot[i];
        sl.t -= dt;
        if (sl.t <= 0) {
          sl.max = 0.18 + rng() * 0.2;
          sl.t = sl.max;
          const s = focusS - 4 + rng() * 38;
          const x = (rng() * 2 - 1) * (track.halfWidth + 1.2);
          track.toWorld(s, x, w);
          pos[i * 3] = w.x; pos[i * 3 + 1] = track.heightAt(s) + 0.04; pos[i * 3 + 2] = w.z;
        }
        life[i] = Math.max(0, sl.t / sl.max);
      }
      geo.attributes.position.needsUpdate = true;
      geo.attributes.life.needsUpdate = true;
    },
    dispose() { geo.dispose(); mat.dispose(); },
  };
}

// ---------- street lamps (night) ----------
// Tall lamp posts along the road with a warm head, a glow sprite and a light pool on the asphalt.
// A handful of real point lights follow the lamps closest to the camera so riders get lit as they pass.
export function createStreetLamps(track, finishS, quality, seed = 1, terrain = null, city = false, lit = true) {
  const group = new THREE.Group();
  const rng = mulberry32(seed ^ 0x1a3b);
  const hw = track.halfWidth;
  const lamps = [];
  let s = 40;
  let side = 1;
  while (s < finishS + 200) {
    // denser near the start/finish and in "village" stretches, sparse elsewhere
    const village = city || Math.sin(s / 900 + seed) > 0.2;
    lamps.push({ s, side, x: side * (hw + 0.9) });
    s += city ? 15 + rng() * 3 : village ? 34 + rng() * 8 : 62 + rng() * 26;
    side = village ? -side : (rng() < 0.75 ? side : -side);
  }
  const w = {}, smp = {};
  const poleGeo = new THREE.CylinderGeometry(0.07, 0.1, 7.2, 8).translate(0, 3.6, 0);
  const armGeo = new THREE.BoxGeometry(1.7, 0.09, 0.12).translate(-0.8, 7.1, 0);
  const headGeo = new THREE.BoxGeometry(0.62, 0.12, 0.28).translate(-1.45, 7.0, 0);
  const bulbGeo = new THREE.PlaneGeometry(0.5, 0.2).rotateX(Math.PI / 2).translate(-1.45, 6.93, 0);
  const metal = new THREE.MeshStandardMaterial({ color: 0x5a5f66, metalness: 0.6, roughness: 0.5 });
  const bulbMat = lit ? new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffd9a0).multiplyScalar(5), toneMapped: false, side: THREE.DoubleSide })
    : new THREE.MeshStandardMaterial({ color: 0xd8d4c8, roughness: 0.3, metalness: 0.1, side: THREE.DoubleSide });
  const count = lamps.length;
  const poles = new THREE.InstancedMesh(poleGeo, metal, count);
  const arms = new THREE.InstancedMesh(armGeo, metal, count);
  const heads = new THREE.InstancedMesh(headGeo, metal, count);
  const bulbs = new THREE.InstancedMesh(bulbGeo, bulbMat, count);
  const poolMat = new THREE.MeshBasicMaterial({ map: glowTexture('pool'), color: new THREE.Color(0xffc887).multiplyScalar(0.8), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
  // light pools: small grids that follow the road and the ground (a flat plate would cut into slopes)
  const PN = 8, PW = 13, PL = 15;
  const poolPos = [], poolUv = [], poolIdx = [];
  const surfaceY = (ss, lat) => (Math.abs(lat) <= hw + 0.3 || !terrain ? track.heightAt(ss) : terrain.height(ss, lat)) + 0.06;
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), sc = new THREE.Vector3(1, 1, 1), p = new THREE.Vector3();
  const glowPos = [];
  lamps.forEach((L, i) => {
    track.toWorld(L.s, L.x, w);
    track.sample(L.s, smp);
    const y = track.heightAt(L.s);
    // arm points over the road: local -x towards the road centre
    e.set(0, -smp.heading + (L.side > 0 ? 0 : Math.PI), 0);
    q.setFromEuler(e);
    p.set(w.x, y, w.z);
    m4.compose(p, q, sc);
    poles.setMatrixAt(i, m4); arms.setMatrixAt(i, m4); heads.setMatrixAt(i, m4); bulbs.setMatrixAt(i, m4);
    // pool on the road under the lamp head
    const px = L.x - L.side * 1.45;
    const base = poolPos.length / 3;
    for (let b = 0; b <= PN; b++) for (let a = 0; a <= PN; a++) {
      const u = (a / PN - 0.5) * PW, v = (b / PN - 0.5) * PL;
      track.toWorld(L.s + v, px + u, w);
      poolPos.push(w.x, surfaceY(L.s + v, px + u), w.z);
      poolUv.push(a / PN, b / PN);
    }
    for (let b = 0; b < PN; b++) for (let a = 0; a < PN; a++) {
      const k = base + b * (PN + 1) + a;
      poolIdx.push(k, k + PN + 1, k + 1, k + 1, k + PN + 1, k + PN + 2);
    }
    track.toWorld(L.s, px, w);
    L.wx = w.x; L.wy = y + 6.85; L.wz = w.z;
    glowPos.push(w.x, y + 6.88, w.z);
  });
  const poolGeo = new THREE.BufferGeometry();
  poolGeo.setAttribute('position', new THREE.Float32BufferAttribute(poolPos, 3));
  poolGeo.setAttribute('uv', new THREE.Float32BufferAttribute(poolUv, 2));
  poolGeo.setIndex(poolIdx);
  const pools = new THREE.Mesh(poolGeo, poolMat);
  for (const im of [poles, arms, heads]) { im.castShadow = !lit && quality === 'high'; im.receiveShadow = false; }
  group.add(poles, arms, heads, bulbs);
  for (const im of [poles, arms, heads, bulbs]) im.frustumCulled = false;
  if (!lit) return { group, lamps, update() {} };   // daytime: just the masts
  group.add(pools);
  // glow sprites as one Points cloud (cheap) — big soft halos that bloom
  const gGeo = new THREE.BufferGeometry();
  gGeo.setAttribute('position', new THREE.Float32BufferAttribute(glowPos, 3));
  const gMat = new THREE.PointsMaterial({ map: glowTexture('dot'), color: new THREE.Color(0xffc887).multiplyScalar(1.6), size: 4.2, sizeAttenuation: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
  const glows = new THREE.Points(gGeo, gMat);
  glows.frustumCulled = false;
  group.add(glows);
  for (const im of [poles, arms, heads, bulbs, pools]) im.frustumCulled = false;

  const nLights = quality === 'high' ? 4 : quality === 'medium' ? 2 : 0;
  const lights = [];
  for (let i = 0; i < nLights; i++) {
    const l = new THREE.PointLight(0xffc887, 0, 26, 1.6);
    group.add(l);
    lights.push(l);
  }
  let nearIdx = 0;
  return {
    group, lamps,
    update(focusS) {
      if (!lights.length) return;
      while (nearIdx < lamps.length - 1 && lamps[nearIdx + 1].s < focusS - 8) nearIdx++;
      while (nearIdx > 0 && lamps[nearIdx].s > focusS - 8) nearIdx--;
      for (let i = 0; i < lights.length; i++) {
        const L = lamps[nearIdx + i];
        const l = lights[i];
        if (!L) { l.intensity = 0; continue; }
        l.position.set(L.wx, L.wy - 0.3, L.wz);
        l.intensity = 60;
      }
    },
  };
}

const discGeo = {
  front: new THREE.PlaneGeometry(1, 1).rotateY(Math.PI),   // faces -z (forward)
  back: new THREE.PlaneGeometry(1, 1),                       // faces +z (backward)
};
discGeo.front.userData.shared = discGeo.back.userData.shared = true;

// Head/tail light glows + a light cone on the road for a vehicle (bike or car). Returns the added objects.
export function addVehicleGlows(root, { head = [], tail = [], beam = null, headSize = 0.9, tailSize = 0.55, headStrength = 2.2 }) {
  // lights are discs facing their direction (a headlight is not visible from behind and vice versa)
  const objs = [];
  for (const [x, y, z] of head) {
    const sp = new THREE.Mesh(discGeo.front, glowMaterial(0xfff1d8, headStrength, 'disc'));
    sp.position.set(x, y, z); sp.scale.setScalar(headSize);
    root.add(sp); objs.push(sp);
  }
  for (const [x, y, z] of tail) {
    const sp = new THREE.Mesh(discGeo.back, glowMaterial(0xff2a14, 1.6, 'disc'));
    sp.position.set(x, y, z); sp.scale.setScalar(tailSize);
    root.add(sp); objs.push(sp);
  }
  if (beam) {
    const [z0, len, width, strength] = beam;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(width, len).rotateX(-Math.PI / 2).translate(0, 0.05, z0 - len / 2), glowMaterial(0xfff0d0, strength, 'beam'));
    // texture apex (v = 0) is at the lamp: flip so the narrow end sits at z0
    const uv = m.geometry.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setY(i, 1 - uv.getY(i));
    root.add(m); objs.push(m);
  }
  return objs;
}

// Lightning: random double flashes; returns the current flash strength (0..1).
export function createLightning(onStrike) {
  let next = 4 + Math.random() * 6, t = 0, pulses = [];
  return {
    update(dt) {
      t += dt;
      if (t > next) {
        t = 0; next = 7 + Math.random() * 12;
        const a = 0.6 + Math.random() * 0.4;
        pulses = [{ at: 0, v: a }, { at: 0.12, v: a * 0.4 }, { at: 0.22, v: a }];
        onStrike && onStrike(a);
      }
      let f = 0;
      for (const p of pulses) {
        const k = t - p.at;
        if (k >= 0 && k < 0.45) f = Math.max(f, p.v * Math.exp(-k * 9));
      }
      return f;
    },
  };
}

// ---------- snow ----------
// Soft flakes around the camera (points), drifting and swirling; amount 0.6 = light, 1.6 = blizzard.
export function createSnow(quality, amount = 1, night = false) {
  const n = Math.round((quality === 'high' ? 6000 : quality === 'medium' ? 3500 : 1600) * amount);
  const seeds = new Float32Array(n * 3);
  const rng = mulberry32(31);
  for (let i = 0; i < n * 3; i++) seeds[i] = rng();
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(seeds, 3));
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false,
    uniforms: {
      time: { value: 0 }, cam: { value: new THREE.Vector3() }, box: { value: new THREE.Vector3(40, 22, 40) },
      wind: { value: new THREE.Vector3(1.6 * amount, 0, 0.8 * amount) }, scale: { value: 600 },
      color: { value: new THREE.Color(night ? 0x8090a8 : 0xffffff) }, opacity: { value: night ? 0.55 : 0.85 },
    },
    vertexShader: /* glsl */`
      uniform float time, scale;
      uniform vec3 cam, box, wind;
      varying float vA;
      void main() {
        vec3 sd = position;
        float fall = 1.2 + fract(sd.x * 17.3) * 0.9;
        vec3 p = sd * box + wind * time - vec3(0.0, fall * time, 0.0);
        p.x += sin(time * 1.3 + sd.y * 40.0) * 0.6;
        p.z += cos(time * 1.1 + sd.z * 40.0) * 0.6;
        vec3 rel = mod(p - cam + box * 0.5, box) - box * 0.5;
        rel.y += 3.0;
        vec4 mv = viewMatrix * vec4(cam + rel, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = scale * (0.035 + fract(sd.z * 9.1) * 0.03) / max(0.5, -mv.z);
        vA = smoothstep(box.x * 0.5, box.x * 0.2, length(rel)) * smoothstep(0.3, 1.2, -mv.z);
      }`,
    fragmentShader: /* glsl */`
      uniform vec3 color;
      uniform float opacity;
      varying float vA;
      void main() {
        float r = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.15, r);
        gl_FragColor = vec4(color, a * opacity * vA);
        #include <colorspace_fragment>
      }`,
  });
  const pts = new THREE.Points(geo, mat);
  pts.frustumCulled = false;
  pts.renderOrder = 5;
  return {
    mesh: pts,
    update(dt, camera, viewportH) {
      mat.uniforms.time.value += dt;
      mat.uniforms.cam.value.copy(camera.position);
      mat.uniforms.scale.value = viewportH * 0.9;
    },
    dispose() { geo.dispose(); mat.dispose(); },
  };
}
