// Small details that make the world feel alive: tyre marks on the asphalt and cheering spectators.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { mulberry32 } from '../core/rng.js';

// ---------- skid marks ----------
// One ring buffer of quads; each rider leaves a dark strip while braking hard or sliding after a crash.
export function createSkidMarks(track, quality, wet = false) {
  const N = quality === 'high' ? 1400 : quality === 'medium' ? 800 : 400;
  const pos = new Float32Array(N * 4 * 3);
  const col = new Float32Array(N * 4 * 4);
  const idx = new Uint32Array(N * 6);
  for (let i = 0; i < N; i++) {
    const b = i * 4;
    idx.set([b, b + 1, b + 2, b + 1, b + 3, b + 2], i * 6);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 4).setUsage(THREE.DynamicDrawUsage));
  geo.setIndex(new THREE.BufferAttribute(idx, 1));
  const mat = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = 1;
  let head = 0;
  const trails = new Map();   // rider -> last point { s, x, l:[x,y,z], r:[x,y,z] }
  const w = {};
  const shade = wet ? 0.05 : 0.02;
  function edge(s, x, half, out) {
    const y = track.heightAt(s) + 0.02;
    track.toWorld(s, x - half, w); out.l = [w.x, y, w.z];
    track.toWorld(s, x + half, w); out.r = [w.x, y, w.z];
    return out;
  }
  function addSegment(a, b, alpha) {
    const i = head; head = (head + 1) % N;
    const p = i * 12;
    pos.set(a.l, p); pos.set(a.r, p + 3); pos.set(b.l, p + 6); pos.set(b.r, p + 9);
    const c = i * 16;
    for (let k = 0; k < 4; k++) col.set([shade, shade, shade, alpha], c + k * 4);
    geo.attributes.position.addUpdateRange(p, 12);
    geo.attributes.color.addUpdateRange(c, 16);
    dirty = true;
  }
  let dirty = false;
  return {
    mesh,
    update(race, focusS) {
      dirty = false;
      geo.attributes.position.clearUpdateRanges();
      geo.attributes.color.clearUpdateRanges();
      for (const r of [...race.riders, ...race.police]) {
        if (Math.abs(r.s - focusS) > 150) { trails.delete(r); continue; }
        if (r.air > 0.12) { trails.delete(r); continue; }
        const crash = r.state === 'crash' && r.speed > 3;
        const brake = r.state === 'ride' && r.brake > 0.75 && r.speed > 14 && !r.offroad;
        const slide = r.state === 'ride' && (Math.abs(r.vx) > 4.5 || r.slide > 0.2) && r.speed > 18 && !r.offroad;
        if (!crash && !brake && !slide) { trails.delete(r); continue; }
        const half = crash ? 0.28 : 0.07;
        const alpha = wet ? 0.25 : crash ? 0.55 : brake ? 0.45 : 0.35;
        const last = trails.get(r);
        if (!last) { trails.set(r, edge(r.s, r.x, half, { s: r.s })); continue; }
        if (r.s - last.s < 0.5) continue;
        const cur = edge(r.s, r.x, half, { s: r.s });
        if (r.s - last.s < 8) addSegment(last, cur, alpha);
        trails.set(r, cur);
      }
      if (dirty) { geo.attributes.position.needsUpdate = true; geo.attributes.color.needsUpdate = true; }
    },
    dispose() { geo.dispose(); mat.dispose(); },
  };
}

// ---------- spectators ----------
// Low-poly people in small crowds at the start, the finish and in a few spots along the road. They bounce and
// wave (vertex shader, per-instance phase); clusters far from the camera are hidden.
// Tapered segment from a to b (cylinder + a ball at the far end), optional marker attribute for the arms.
function seg(a, b, r0, r1, radial = 8) {
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
  const len = va.distanceTo(vb);
  const g = new THREE.CylinderGeometry(r1, r0, len, radial, 1, true).translate(0, len / 2, 0);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), vb.clone().sub(va).normalize()));
  g.translate(va.x, va.y, va.z);
  const ball = new THREE.SphereGeometry(r1, radial, 5).translate(vb.x, vb.y, vb.z);
  return mergeGeometries([g.toNonIndexed(), ball.toNonIndexed()]);
}
const mark = (g, v) => { g.setAttribute('arm', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count).fill(v), 1)); return g; };
const paintV = (g, c) => {
  const col = new THREE.Color(c), n = g.attributes.position.count, arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) col.toArray(arr, i * 3);
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return g.index ? g.toNonIndexed() : g;
};
// A person ~1.75 m: shirt part (instance colour) and the rest (skin, hair, trousers, shoes; vertex colours).
// cheer = arms up (waving), otherwise arms down and clapping. arm attribute: ±1 waving arm, ±2 clapping arm.
function personGeometry(cheer, winter = false) {
  // torso: a lathe (hips → waist → chest → shoulders), flattened front to back
  const prof = [[0.0, 0.9], [0.155, 0.9], [0.165, 0.98], [0.145, 1.08], [0.17, 1.24], [0.195, 1.38], [0.17, 1.45], [0.07, 1.5], [0.0, 1.5]].map(([r, y]) => new THREE.Vector2(r, y));
  const torso = new THREE.LatheGeometry(prof, 12).scale(winter ? 1.12 : 1, 1, winter ? 0.72 : 0.62).toNonIndexed();   // a padded jacket in the cold
  const shirtParts = [mark(torso, 0)];
  const skinParts = [];
  for (const sd of [-1, 1]) {
    const sh = [sd * 0.2, 1.4, 0];
    let el, wr;
    if (cheer) { el = [sd * 0.36, 1.66, 0.02]; wr = [sd * 0.42, 1.94, 0.04]; }
    else { el = [sd * 0.24, 1.13, 0.06]; wr = [sd * 0.1, 1.04, 0.24]; }
    const v = cheer ? sd : sd * 2;
    shirtParts.push(mark(seg(sh, el, 0.058, 0.05), v));                   // sleeve / upper arm
    skinParts.push(mark(paintV(seg(el, wr, 0.045, 0.038), 0xd9a47e), v));  // forearm
    skinParts.push(mark(paintV(new THREE.SphereGeometry(0.045, 8, 6).scale(0.8, 1.2, 0.6).translate(wr[0] * 1.03, wr[1] + (cheer ? 0.05 : 0), wr[2] + (cheer ? 0 : 0.03)), 0xd9a47e), v));   // hand
  }
  const shirt = mergeGeometries(shirtParts);
  const rest = [];
  // head on a neck: skin, hair cap, a nose for some shape
  rest.push(mark(paintV(seg([0, 1.47, 0], [0, 1.56, 0.01], 0.055, 0.05), 0xd9a47e), 0));
  rest.push(mark(paintV(new THREE.SphereGeometry(0.105, 12, 10).scale(0.9, 1.12, 1.0).translate(0, 1.66, 0.01), 0xd9a47e), 0));
  if (winter) {
    // knitted hat with a bobble, a scarf around the neck
    rest.push(mark(paintV(new THREE.SphereGeometry(0.118, 12, 6, 0, Math.PI * 2, 0, Math.PI * 0.52).scale(0.95, 1.15, 1.05).translate(0, 1.685, -0.005), cheer ? 0xb8262e : 0x2e3c52), 0));
    rest.push(mark(paintV(new THREE.SphereGeometry(0.035, 8, 6).translate(0, 1.825, 0), 0xf2f2f2), 0));
    rest.push(mark(paintV(new THREE.TorusGeometry(0.07, 0.035, 6, 12).rotateX(Math.PI / 2).translate(0, 1.49, 0.005), cheer ? 0x2a5fa8 : 0xd8a020), 0));
    rest.push(mark(paintV(new THREE.BoxGeometry(0.07, 0.22, 0.03).translate(0.04, 1.36, 0.1), cheer ? 0x2a5fa8 : 0xd8a020), 0));
  } else rest.push(mark(paintV(new THREE.SphereGeometry(0.11, 12, 6, 0, Math.PI * 2, 0, Math.PI * 0.5).scale(0.92, 1.1, 1.05).translate(0, 1.68, -0.005), 0x3a2a1e), 0));
  rest.push(mark(paintV(new THREE.ConeGeometry(0.018, 0.04, 5).rotateX(Math.PI / 2).translate(0, 1.65, 0.11), 0xc8906c), 0));
  // legs: trousers (hip → knee → ankle) and shoes
  for (const sd of [-1, 1]) {
    rest.push(mark(paintV(seg([sd * 0.085, 0.95, 0], [sd * 0.09, 0.5, 0.01], 0.075, 0.058), 0x2a3550), 0));
    rest.push(mark(paintV(seg([sd * 0.09, 0.5, 0.01], [sd * 0.095, 0.08, 0], 0.056, 0.045), 0x2a3550), 0));
    rest.push(mark(paintV(new THREE.BoxGeometry(0.1, 0.08, 0.26).translate(sd * 0.095, 0.04, 0.05), 0x1c1c1e), 0));
  }
  const restG = mergeGeometries([...rest, ...skinParts]);
  for (const g of [shirt, restG]) { g.deleteAttribute('uv'); g.computeVertexNormals(); }
  return { shirt, rest: restG };
}

const crowdUniforms = { uT: { value: 0 } };
function crowdMaterial(kind) {
  const m = new THREE.MeshLambertMaterial(kind === 'rest' ? { vertexColors: true } : {});
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uT = crowdUniforms.uT;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>
        uniform float uT;
        attribute float arm;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        float ph = float(gl_InstanceID) * 1.731;
        float hype = 0.5 + 0.5 * sin(uT * 0.7 + ph * 0.3);
        if (abs(arm) > 1.5) {
          // clapping: forearms swing in and out a little in front of the chest
          float sd = sign(arm);
          transformed.x -= sd * (0.5 + 0.5 * sin(uT * 11.0 + ph)) * 0.06 * hype * smoothstep(1.3, 1.0, transformed.y);
        } else if (abs(arm) > 0.5) {
          // wave: rotate the raised arm about the shoulder
          vec2 sh = vec2(arm * 0.2, 1.4);
          float a = arm * (sin(uT * 9.0 + ph) * 0.45 - 0.1) * hype;
          vec2 d = transformed.xy - sh;
          transformed.xy = sh + vec2(d.x * cos(a) - d.y * sin(a), d.x * sin(a) + d.y * cos(a));
        }
        transformed.y += max(0.0, sin(uT * 7.0 + ph)) * 0.16 * hype;`);
  };
  m.customProgramCacheKey = () => 'crowd-' + kind;
  return m;
}

export function createSpectators(track, terrain, finishS, quality, seed = 1, night = false, winter = false) {
  const group = new THREE.Group();
  const kinds = [personGeometry(true, winter), personGeometry(false, winter)];
  const shirtMat = crowdMaterial('shirt'), restMat = crowdMaterial('rest');
  const rng = mulberry32(seed ^ 0x5bec);
  const hw = track.halfWidth;
  const scale = quality === 'high' ? 1 : quality === 'medium' ? 0.6 : 0.3;
  // clusters: [s0, s1, density per metre per side, sides]
  const clusters = [[6, 70, 0.9, [-1, 1]], [finishS - 70, finishS + 25, 1.1, [-1, 1]]];
  for (let s = 600; s < finishS - 300; s += 700 + rng() * 900) clusters.push([s, s + 30 + rng() * 30, 0.6, [rng() < 0.5 ? -1 : 1]]);
  const shirts = [0xd23b3b, 0x2f6fd0, 0xf2c230, 0x2fa65a, 0xf2f2f2, 0x1d1d22, 0xff7a2a, 0x8a3fc0, 0x35c6d8];
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), sc = new THREE.Vector3(), p = new THREE.Vector3(), c = new THREE.Color(), w = {}, smp = {};
  const parts = [];
  for (const [s0, s1, dens, sides] of clusters) {
    const items = [];
    for (const side of sides) {
      const n = Math.round((s1 - s0) * dens * scale);
      for (let k = 0; k < n; k++) {
        const s = s0 + rng() * (s1 - s0);
        if (s < 0 || s > track.length - 5) continue;
        const d = 3.2 + rng() * rng() * 6;    // a front row near the barrier, a few further back
        const lat = terrain.clampLateral(Math.round(s / track.step), side * (hw + d));
        if (Math.abs(lat) < hw + 2.6) continue;
        items.push({ s, lat, side });
      }
    }
    if (!items.length) continue;
    for (const it of items) it.kind = rng() < 0.55 ? 0 : 1;
    for (let kk = 0; kk < 2; kk++) {
    const list = items.filter((it) => it.kind === kk);
    if (!list.length) continue;
    const a = new THREE.InstancedMesh(kinds[kk].shirt, shirtMat, list.length);
    const b = new THREE.InstancedMesh(kinds[kk].rest, restMat, list.length);
    list.forEach((it, k) => {
      track.toWorld(it.s, it.lat, w);
      track.sample(it.s, smp);
      p.set(w.x, terrain.height(it.s, it.lat) - 0.03, w.z);
      // face the road (local +z towards the viewer = towards the road centre), a little random
      e.set(0, -smp.heading + (it.side > 0 ? -Math.PI / 2 : Math.PI / 2) + (rng() - 0.5) * 0.8, 0);
      q.setFromEuler(e);
      const h = 0.88 + rng() * 0.22;
      sc.set(h * (0.9 + rng() * 0.25), h, h);
      m4.compose(p, q, sc);
      a.setMatrixAt(k, m4); b.setMatrixAt(k, m4);
      a.setColorAt(k, c.set(shirts[Math.floor(rng() * shirts.length)]).multiplyScalar(night ? 0.6 : 1));
      // skin tone / trouser shade variety
      const tone = rng();
      b.setColorAt(k, tone < 0.2 ? c.setRGB(0.62, 0.5, 0.42) : tone < 0.35 ? c.setRGB(0.8, 0.72, 0.66) : c.setScalar(0.85 + rng() * 0.3));
    });
    for (const im of [a, b]) { im.computeBoundingSphere(); im.castShadow = quality === 'high'; im.userData.s = (s0 + s1) / 2; }
    group.add(a, b);
    parts.push(a, b);
    }
  }
  return {
    group,
    update(dt, focusS) {
      crowdUniforms.uT.value += dt;
      for (const m of parts) m.visible = Math.abs(m.userData.s - focusS) < 380;
    },
  };
}

// ---------- birds ----------
// A couple of loose flocks gliding and flapping high over the landscape (day, dry weather only). Each bird
// is two wing triangles; the vertex shader beats the wings with a per-bird phase. The flocks drift and are
// re-placed ahead of the camera when they fall behind or too far away.
const birdUniforms = { uT: { value: 0 } };
export function createBirds(count = 22, seed = 3) {
  const rng = mulberry32(seed ^ 0xb1d5);
  // body + wings in local space: wingspan ~1 m, the bird flies along -z
  const pos = [], wing = [];
  const tri = (a, b, c, wa, wb, wc) => { pos.push(...a, ...b, ...c); wing.push(wa, wb, wc); };
  for (const sd of [-1, 1]) {
    tri([0, 0, -0.12], [0, 0, 0.12], [sd * 0.55, 0.0, 0.08], 0, 0, sd);          // wing (tip marked)
    tri([0, 0, -0.12], [sd * 0.55, 0.0, 0.08], [sd * 0.28, 0, -0.02], 0, sd, sd * 0.5);
  }
  tri([0, 0.02, -0.2], [-0.04, 0, 0.18], [0.04, 0, 0.18], 0, 0, 0);               // body
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('wing', new THREE.Float32BufferAttribute(wing, 1));
  geo.computeVertexNormals();
  const mat = new THREE.MeshBasicMaterial({ color: 0x23262b, side: THREE.DoubleSide, fog: true });
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uT = birdUniforms.uT;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uT;\nattribute float wing;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        float ph = float(gl_InstanceID) * 2.17;
        // flap in bursts, glide in between
        float burst = smoothstep(-0.2, 0.4, sin(uT * 0.7 + ph));
        float beat = sin(uT * 11.0 + ph) * 0.9 * burst + 0.12;
        transformed.y += abs(wing) * beat * 0.5 * (abs(wing) > 0.75 ? 1.0 : 0.55);`);
  };
  mat.customProgramCacheKey = () => 'birds';
  const mesh = new THREE.InstancedMesh(geo, mat, count);
  mesh.frustumCulled = false;
  const flocks = [0, 1].map(() => ({ c: new THREE.Vector3(), v: new THREE.Vector3(), placed: false }));
  const offs = Array.from({ length: count }, (_, i) => ({ f: i % 2, o: new THREE.Vector3((rng() - 0.5) * 16, (rng() - 0.5) * 5, (rng() - 0.5) * 16), w: rng() * 6 }));
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), p = new THREE.Vector3(), sc = new THREE.Vector3(1.9, 1.9, 1.9), fwd = new THREE.Vector3();
  return {
    mesh,
    update(dt, camera) {
      birdUniforms.uT.value += dt;
      const t = birdUniforms.uT.value;
      camera.getWorldDirection(fwd); fwd.y = 0; fwd.normalize();
      flocks.forEach((F, k) => {
        const d = F.c.distanceTo(camera.position);
        const ahead = p.copy(F.c).sub(camera.position).dot(fwd);
        if (!F.placed || d > 320 || ahead < -40) {
          // new flock somewhere ahead, crossing the view
          const side = k ? 1 : -1;
          F.c.copy(camera.position).addScaledVector(fwd, 90 + rng() * 90);
          const lat = 25 + rng() * 50;
          F.c.x += -fwd.z * side * lat; F.c.z += fwd.x * side * lat;
          F.c.y = camera.position.y + 16 + rng() * 18;
          F.v.set(-fwd.z * -side, 0, fwd.x * -side).multiplyScalar(7 + rng() * 4).addScaledVector(fwd, 2);
          F.placed = true;
        }
        F.c.addScaledVector(F.v, dt);
      });
      offs.forEach((b, i) => {
        const F = flocks[b.f];
        p.copy(F.c).add(b.o);
        p.x += Math.sin(t * 0.5 + b.w) * 2.5; p.y += Math.sin(t * 0.8 + b.w * 1.7) * 1.2; p.z += Math.cos(t * 0.45 + b.w) * 2.5;
        e.set(Math.sin(t * 0.8 + b.w) * 0.15, Math.atan2(-F.v.x, -F.v.z), Math.sin(t * 0.6 + b.w) * 0.25, 'YXZ'); q.setFromEuler(e);
        m4.compose(p, q, sc);
        mesh.setMatrixAt(i, m4);
      });
      mesh.instanceMatrix.needsUpdate = true;
    },
  };
}

// ---------- tumbleweeds (desert) ----------
// A few balls of dry twigs bowling across the road in the wind: they roll, hop over bumps and get re-launched
// ahead of the player once they are behind or off to the side.
export function createTumbleweeds(track, terrain, count = 4, seed = 9) {
  const rng = mulberry32(seed ^ 0x7b1e);
  const twigs = [];
  const up = new THREE.Vector3(0, 1, 0);
  for (let k = 0; k < 70; k++) {
    const a = new THREE.Vector3(rng() - 0.5, rng() - 0.5, rng() - 0.5).normalize().multiplyScalar(0.25 + rng() * 0.2);
    const b = new THREE.Vector3(rng() - 0.5, rng() - 0.5, rng() - 0.5).normalize().multiplyScalar(0.3 + rng() * 0.22);
    const d = b.clone().sub(a), L = d.length();
    twigs.push(new THREE.CylinderGeometry(0.008, 0.012, L, 3, 1, true).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(up, d.normalize())).translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2));
  }
  const geo = mergeGeometries(twigs);
  const mat = new THREE.MeshStandardMaterial({ color: 0x9a7a4a, roughness: 1 });
  const group = new THREE.Group();
  const w = {}, smp = {};
  const items = Array.from({ length: count }, () => {
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = true;
    m.scale.setScalar(0.9 + rng() * 0.8);
    const holder = new THREE.Group();   // faces along the road, so the ball rolls about the road's direction
    holder.add(m);
    group.add(holder);
    return { m, holder, s: 0, lat: 0, v: 0, y: 0, vy: 0, live: false, delay: rng() * 4 };
  });
  const launch = (it, ps) => {
    const dir = rng() < 0.5 ? -1 : 1;
    it.s = ps + 110 + rng() * 120;
    it.lat = -dir * (track.halfWidth + 5 + rng() * 8);
    it.v = dir * (4 + rng() * 3.5);
    it.y = 0; it.vy = 0; it.live = true;
  };
  return {
    group,
    update(dt, ps) {
      for (const it of items) {
        if (!it.live) { it.delay -= dt; it.holder.visible = false; if (it.delay <= 0) launch(it, ps); continue; }
        it.lat += it.v * dt;
        it.s += Math.sin(it.lat * 0.3) * 0.6 * dt;
        // hops: gravity plus a random kick whenever it touches down
        it.vy -= 9.8 * dt; it.y += it.vy * dt;
        if (it.y <= 0) { it.y = 0; it.vy = rng() < 0.35 ? 1.5 + rng() * 2.5 : 0; }
        const r = 0.45 * it.m.scale.x;
        const ground = Math.abs(it.lat) <= track.halfWidth + 1 ? track.heightAt(it.s) : terrain.height(it.s, it.lat);
        track.toWorld(it.s, it.lat, w);
        track.sample(it.s, smp);
        it.holder.position.set(w.x, ground + r + it.y, w.z);
        it.holder.rotation.y = -smp.heading;
        it.m.rotation.z -= (it.v / r) * dt;
        it.m.rotation.x += 0.4 * dt;
        it.holder.visible = true;
        if (it.s < ps - 20 || Math.abs(it.lat) > track.halfWidth + 30) { it.live = false; it.delay = 1 + rng() * 5; }
      }
    },
  };
}
