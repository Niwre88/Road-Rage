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
        const crash = r.state === 'crash' && r.speed > 3;
        const brake = r.state === 'ride' && r.brake > 0.75 && r.speed > 14 && !r.offroad;
        const slide = r.state === 'ride' && Math.abs(r.vx) > 4.5 && r.speed > 18 && !r.offroad;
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
function personGeometry() {
  // shirt part (instance colour) with arms marked for the wave animation
  const torso = new THREE.CylinderGeometry(0.17, 0.15, 0.62, 8).translate(0, 1.18, 0);
  const arm = (side) => {
    const g = new THREE.CylinderGeometry(0.05, 0.045, 0.6, 6).translate(0, -0.3, 0).rotateZ(side * 2.6).translate(side * 0.2, 1.45, 0);
    const a = new Float32Array(g.attributes.position.count).fill(side);
    g.setAttribute('arm', new THREE.BufferAttribute(a, 1));
    return g;
  };
  const zero = (g) => { g.setAttribute('arm', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count), 1)); return g; };
  const shirt = mergeGeometries([zero(torso), arm(-1), arm(1)].map((g) => g.toNonIndexed()));
  // skin + trousers with vertex colours
  const paint = (g, c) => {
    const col = new THREE.Color(c);
    const arr = new Float32Array(g.attributes.position.count * 3);
    for (let i = 0; i < arr.length; i += 3) { arr[i] = col.r; arr[i + 1] = col.g; arr[i + 2] = col.b; }
    g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
    return g.toNonIndexed();
  };
  const head = paint(new THREE.SphereGeometry(0.12, 10, 8).translate(0, 1.62, 0), 0xd9a47e);
  const hair = paint(new THREE.SphereGeometry(0.125, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.45).translate(0, 1.64, 0.01), 0x3a2a1e);
  const legs = [-1, 1].map((sd) => paint(new THREE.CylinderGeometry(0.07, 0.06, 0.88, 6).translate(sd * 0.08, 0.44, 0), 0x2a3550));
  const rest = mergeGeometries([head, hair, ...legs]);
  for (const g of [shirt, rest]) g.computeVertexNormals();
  return { shirt, rest };
}

const crowdUniforms = { uT: { value: 0 } };
function crowdMaterial(kind) {
  const m = new THREE.MeshLambertMaterial(kind === 'rest' ? { vertexColors: true } : {});
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uT = crowdUniforms.uT;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>
        uniform float uT;
        ${kind === 'shirt' ? 'attribute float arm;' : ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        float ph = float(gl_InstanceID) * 1.731;
        float hype = 0.5 + 0.5 * sin(uT * 0.7 + ph * 0.3);
        ${kind === 'shirt' ? `
        if (abs(arm) > 0.5) {
          // wave: rotate the arm about the shoulder
          vec2 sh = vec2(arm * 0.2, 1.45);
          float a = arm * (sin(uT * 9.0 + ph) * 0.55 - 0.2) * hype;
          vec2 d = transformed.xy - sh;
          transformed.xy = sh + vec2(d.x * cos(a) - d.y * sin(a), d.x * sin(a) + d.y * cos(a));
        }` : ''}
        transformed.y += max(0.0, sin(uT * 7.0 + ph)) * 0.16 * hype;`);
  };
  m.customProgramCacheKey = () => 'crowd-' + kind;
  return m;
}

export function createSpectators(track, terrain, finishS, quality, seed = 1, night = false) {
  const group = new THREE.Group();
  const { shirt, rest } = personGeometry();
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
    const a = new THREE.InstancedMesh(shirt, shirtMat, items.length);
    const b = new THREE.InstancedMesh(rest, restMat, items.length);
    items.forEach((it, k) => {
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
      b.setColorAt(k, c.setScalar(0.85 + rng() * 0.3));
    });
    for (const im of [a, b]) { im.computeBoundingSphere(); im.castShadow = quality === 'high'; im.userData.s = (s0 + s1) / 2; }
    group.add(a, b);
    parts.push(a, b);
  }
  shirt.userData.shared = rest.userData.shared = false;
  return {
    group,
    update(dt, focusS) {
      crowdUniforms.uT.value += dt;
      for (const m of parts) m.visible = Math.abs(m.userData.s - focusS) < 380;
    },
  };
}
