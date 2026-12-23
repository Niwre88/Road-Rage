// Detailed procedural sport bike + rider. Local axes: forward = -z, up = +y, right = +x. Origin = ground under the bike centre.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { CRASH_TIME } from '../game/combat.js';
import { loft, lathe } from './loft.js';

import { getModel } from './assets.js';
import { createRiderModel, maskMaterial } from './riderModel.js';
import { paletteMaterial } from './palette.js';

const WHEEL_R = 0.31;
const FRONT_Z = -0.7, REAR_Z = 0.72;

// ---------- helpers ----------
function strip(g) {
  const n = g.index ? g.toNonIndexed() : g;
  for (const k of Object.keys(n.attributes)) if (!['position', 'normal', 'uv'].includes(k)) n.deleteAttribute(k);
  if (!n.attributes.uv) n.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(n.attributes.position.count * 2), 2));
  return n;
}
function col(geo, color) {
  const g = strip(geo);
  const c = new THREE.Color(color);
  const n = g.attributes.position.count;
  const a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  return g;
}
// colour per vertex from its position
function colorBy(geo, fn) {
  const g = strip(geo);
  const p = g.attributes.position, n = p.count;
  const a = new Float32Array(n * 3), c = new THREE.Color();
  for (let i = 0; i < n; i++) { c.set(fn(p.getX(i), p.getY(i), p.getZ(i))); a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  return g;
}
const T = (g, x, y, z) => { g.translate(x, y, z); return g; };
const up = new THREE.Vector3(0, 1, 0);
// cylinder / capsule from point a to point b
function tube(a, b, r1, r2 = r1, seg = 12) {
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
  const len = va.distanceTo(vb);
  const g = new THREE.CylinderGeometry(r2, r1, len, seg, 1);
  g.translate(0, len / 2, 0);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(up, vb.clone().sub(va).normalize()));
  g.translate(va.x, va.y, va.z);
  return g;
}
function capsule(a, b, r, seg = 12) {
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
  const len = va.distanceTo(vb);
  const g = new THREE.CapsuleGeometry(r, len, 6, seg);
  g.translate(0, len / 2, 0);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(up, vb.clone().sub(va).normalize()));
  g.translate(va.x, va.y, va.z);
  return g;
}
// box of cross-section w × h from a to b (h measured in the plane containing up)
function beam(a, b, w, h) {
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
  const len = va.distanceTo(vb);
  const g = new THREE.BoxGeometry(w, h, len);
  const dir = vb.clone().sub(va).normalize();
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir));
  const mid = va.clone().add(vb).multiplyScalar(0.5);
  g.translate(mid.x, mid.y, mid.z);
  return g;
}
// smooth pipe through points
function sweep(points, r, seg = 8) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
  return new THREE.TubeGeometry(curve, 16, r, seg, false);
}
// Shaped limb from a to b: a ring per profile point [t (0..1 along a→b), radius], coloured per vertex by
// colorFn(t, out, upward) where out = cos of the angle towards +x (the limb's outer side for side = +1).
const _X = new THREE.Vector3(1, 0, 0);
function limb(a, b, prof, colorFn, { seg = 14, side = 1, flat = 1 } = {}) {
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
  const dir = vb.clone().sub(va); const len = dir.length(); dir.normalize();
  let sd = _X.clone().sub(dir.clone().multiplyScalar(_X.dot(dir)));
  if (sd.lengthSq() < 1e-6) sd = new THREE.Vector3(0, 0, 1);
  sd.normalize();
  const u2 = new THREE.Vector3().crossVectors(dir, sd).normalize();
  const pos = [], uv = [], colr = [], idx = [];
  const c = new THREE.Color();
  const ring = seg + 1;
  prof.forEach(([t, r], i) => {
    const cen = va.clone().addScaledVector(dir, t * len);
    for (let k = 0; k <= seg; k++) {
      const ang = (k / seg) * Math.PI * 2;
      const co = Math.cos(ang), si = Math.sin(ang);
      const p = cen.clone().addScaledVector(sd, co * r * flat).addScaledVector(u2, si * r);
      pos.push(p.x, p.y, p.z); uv.push(k / seg, t);
      c.set(colorFn(t, co * side, si));
      colr.push(c.r, c.g, c.b);
    }
    if (i < prof.length - 1) for (let k = 0; k < seg; k++) { const q = i * ring + k; idx.push(q, q + 1, q + ring, q + 1, q + ring + 1, q + ring); }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(colr, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g.toNonIndexed();
}
// radius profiles (t, r): rounded ends, a little muscle
const PROF = {
  thigh: [[-0.1, 0.0], [-0.08, 0.05], [-0.02, 0.078], [0.15, 0.088], [0.45, 0.082], [0.8, 0.066], [1.0, 0.06], [1.07, 0.04], [1.1, 0.0]],
  shin: [[-0.1, 0.0], [-0.08, 0.045], [0.0, 0.062], [0.2, 0.068], [0.45, 0.06], [0.8, 0.047], [1.0, 0.045], [1.04, 0.0]],
  upper: [[-0.14, 0.0], [-0.1, 0.05], [0.0, 0.066], [0.3, 0.064], [0.75, 0.055], [1.0, 0.05], [1.08, 0.0]],
  fore: [[-0.08, 0.0], [-0.05, 0.045], [0.05, 0.054], [0.3, 0.056], [0.75, 0.045], [1.0, 0.041], [1.03, 0.0]],
  boot: [[-0.06, 0.0], [-0.03, 0.05], [0.1, 0.058], [0.55, 0.055], [0.85, 0.045], [1.0, 0.03], [1.04, 0.0]],
};
const rbox = (w, h, d, r, x, y, z) => T(new RoundedBoxGeometry(w, h, d, 2, r), x, y, z);
const ellipsoid = (rx, ry, rz, x, y, z, ws = 16, hs = 12) => T(new THREE.SphereGeometry(1, ws, hs).scale(rx, ry, rz), x, y, z);

// ---------- shared bike geometry ----------
const sharedByKind = {};
function sharedGeometries(kind = 'sport') {
  if (sharedByKind[kind]) return sharedByKind[kind];
  const naked = kind === 'naked', superb = kind === 'super';
  // fairing + tank + tail as one loft (painted with the livery). Sport-bike silhouette: a sharp nose,
  // deep side panels in front of the engine, cut away behind them so engine and frame show,
  // a raised tank and a thin upswept tail. Higher superellipse exponents give crisper edges.
  const body = naked ? nakedBody() : loft([
    { z: -1.12, cy: 0.755, w: 0.025, top: 0.02, bot: 0.025, n: 2.0 },
    { z: -1.04, cy: 0.765, w: 0.085, top: 0.055, bot: 0.085, n: 2.8 },
    { z: -0.92, cy: 0.785, w: 0.155, top: 0.11, bot: 0.15, n: 3.4 },
    { z: -0.76, cy: 0.805, w: 0.215, top: 0.16, bot: 0.22, n: 3.8 },
    { z: -0.62, cy: 0.81, w: 0.24, top: 0.18, bot: 0.27, n: 3.8 },
    { z: -0.5, cy: 0.80, w: 0.245, top: 0.2, bot: 0.3, n: 3.6 },
    { z: -0.36, cy: 0.84, w: 0.235, top: 0.2, bot: 0.22, n: 3.4 },
    { z: -0.2, cy: 0.9, w: 0.205, top: 0.17, bot: 0.1, n: 3.0 },
    { z: -0.02, cy: 0.91, w: 0.175, top: 0.14, bot: 0.06, n: 2.9 },
    { z: 0.12, cy: 0.93, w: 0.14, top: 0.07, bot: 0.07, n: 2.8 },
    { z: 0.34, cy: 0.97, w: 0.12, top: 0.06, bot: 0.1, n: 3.0 },
    { z: 0.62, cy: 1.01, w: 0.1, top: 0.065, bot: 0.075, n: 3.2 },
    { z: 0.86, cy: 1.06, w: 0.06, top: 0.045, bot: 0.04, n: 3.0 },
    { z: 0.99, cy: 1.09, w: 0.02, top: 0.02, bot: 0.02, n: 2.4 },
  ], { segments: 36, steps: 5 });
  const seat = loft([
    { z: 0.0, cy: 0.99, w: 0.1, top: 0.02, bot: 0.03 },
    { z: 0.1, cy: 0.995, w: 0.14, top: 0.045, bot: 0.04 },
    { z: 0.3, cy: 1.01, w: 0.125, top: 0.04, bot: 0.04 },
    { z: 0.42, cy: 1.05, w: 0.09, top: 0.04, bot: 0.03 },
    { z: 0.54, cy: 1.06, w: 0.06, top: 0.03, bot: 0.02 },
  ], { segments: 20, steps: 3 });
  const screen = naked ? null : loft([
    { z: -0.96, cy: 0.875, w: 0.1, top: 0.015, bot: 0.012, n: 3 },
    { z: -0.82, cy: 0.95, w: 0.15, top: 0.05, bot: 0.012, n: 3 },
    { z: -0.68, cy: 1.03, w: 0.165, top: 0.06, bot: 0.015, n: 3 },
    { z: -0.58, cy: 1.05, w: 0.15, top: 0.02, bot: 0.015, n: 3 },
  ], { segments: 20, steps: 3 });

  // metal parts (vertex coloured)
  const gold = 0xc9a24a, alu = 0xb8bec6, dark = 0x2a2c30, ti = 0x9aa3ad, black = 0x111214;
  const metal = mergeGeometries([
    ...[-1, 1].map((sx) => col(tube([sx * 0.085, 0.64, -0.635], [sx * 0.085, 0.99, -0.53], 0.027), gold)),        // fork tubes
    ...[-1, 1].map((sx) => col(tube([sx * 0.085, WHEEL_R, FRONT_Z], [sx * 0.085, 0.66, -0.628], 0.036, 0.034), black)), // sliders
    col(rbox(0.24, 0.04, 0.09, 0.015, 0, 0.99, -0.54), alu),                                                     // top clamp
    ...(naked ? nakedBar(alu, black) : [-1, 1].map((sx) => col(tube([sx * 0.09, 0.96, -0.5], [sx * 0.31, 0.93, -0.44], 0.014), alu))),   // clip-ons / tubular bar
    col(tube([-0.04, 0.42, 0.25], [0.04, 0.42, 0.25], 0.05), dark),                                              // swingarm pivot
    ...[-1, 1].map((sx) => {                                                                                       // swingarm (pivot → axle)
      const g = new RoundedBoxGeometry(0.04, 0.1, 0.5, 2, 0.02);
      g.scale(1, 1, 1).rotateX(Math.atan2(0.42 - WHEEL_R, REAR_Z - 0.25));
      return col(T(g, sx * 0.105, (0.42 + WHEEL_R) / 2, (0.25 + REAR_Z) / 2), alu);
    }),
    col(tube([-0.13, WHEEL_R, REAR_Z], [0.13, WHEEL_R, REAR_Z], 0.022), alu),                                     // rear axle
    col(tube([-0.13, WHEEL_R, FRONT_Z], [0.13, WHEEL_R, FRONT_Z], 0.02), alu),
    // twin-spar aluminium frame: steering head → over the engine → swingarm pivot
    col(tube([0, 0.86, -0.6], [0, 1.0, -0.56], 0.045), alu),                                                     // steering head
    ...[-1, 1].flatMap((sx) => [
      col(beam([sx * 0.07, 0.95, -0.56], [sx * 0.165, 0.84, -0.22], 0.045, 0.14), alu),
      col(beam([sx * 0.165, 0.84, -0.22], [sx * 0.15, 0.6, 0.18], 0.045, 0.15), alu),
      col(beam([sx * 0.15, 0.6, 0.18], [sx * 0.13, 0.42, 0.26], 0.045, 0.12), alu),
      col(tube([sx * 0.15, 0.42, 0.25], [sx * 0.17, 0.42, 0.25], 0.04, 0.04, 14), dark),                       // pivot cap
    ]),
    // rear subframe up to the tail, battery/airbox under the seat
    ...[-1, 1].flatMap((sx) => [
      col(tube([sx * 0.15, 0.82, -0.12], [sx * 0.08, 0.94, 0.72], 0.014), alu),
      col(tube([sx * 0.14, 0.6, 0.16], [sx * 0.08, 0.92, 0.6], 0.012), alu),
    ]),
    col(rbox(0.19, 0.16, 0.36, 0.03, 0, 0.8, 0.34), 0x1a1b1f),
    // radiator behind the front wheel, slanted
    col(beam([0, 0.42, -0.42], [0, 0.78, -0.48], 0.32, 0.05), 0x1c1e22),
    ...Array.from({ length: 7 }, (_, k) => col(beam([-0.15 + k * 0.05, 0.43, -0.45], [-0.15 + k * 0.05, 0.77, -0.51], 0.006, 0.01), 0x4a4e55)),
    // four exhaust headers sweeping down in front of the engine into a collector
    ...[-0.09, -0.03, 0.03, 0.09].map((x, k) => col(sweep([[x, 0.62, -0.28], [x * 1.1, 0.48, -0.37], [x * 0.6, 0.26, -0.3], [0.02 + k * 0.01, 0.18, -0.08]], 0.02), ti)),
    col(rbox(0.30, 0.30, 0.42, 0.05, 0, 0.42, -0.06), dark),                                                      // engine
    col(rbox(0.33, 0.12, 0.22, 0.03, 0, 0.62, -0.16), 0x3a3d42),                                                  // cylinder head
    col(tube([0.15, 0.4, -0.02], [0.18, 0.4, -0.02], 0.11, 0.1, 24), 0x5a5f66),                                  // clutch cover
    col(tube([-0.15, 0.42, 0.02], [-0.175, 0.42, 0.02], 0.085, 0.08, 22), 0x5a5f66),                             // alternator cover
    col(rbox(0.26, 0.08, 0.3, 0.03, 0, 0.22, -0.04), 0x2a2c30),                                                   // oil sump
    ...[0, 1, 2, 3].map((k) => col(rbox(0.34, 0.012, 0.2, 0.004, 0, 0.5 + k * 0.025, -0.16), 0x4a4e55)),         // fins
    col(tube([0.0, 0.3, -0.2], [0.13, 0.26, 0.2], 0.035), ti),                                                   // header
    col(tube([0.13, 0.26, 0.2], [0.17, 0.52, 0.6], 0.04), ti),
    col(lathe([[0.0, 0], [0.065, 0.01], [0.07, 0.05], [0.07, 0.36], [0.055, 0.4], [0.04, 0.41], [0, 0.41]], 18).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(up, new THREE.Vector3(0.05, 0.52, 0.85).normalize())).translate(0.17, 0.5, 0.56), 0x8d949c), // silencer
    col(tube([0.165, 0.71, 0.88], [0.168, 0.716, 0.895], 0.042), black),
    // brake discs (front twin, rear single) – static, the rotating rim covers them
    ...[-1, 1].map((sx) => col(tube([sx * 0.07, WHEEL_R, FRONT_Z], [sx * 0.074, WHEEL_R, FRONT_Z], 0.16, 0.16, 28), 0xa8adb4)),
    col(tube([-0.075, WHEEL_R, REAR_Z], [-0.079, WHEEL_R, REAR_Z], 0.11, 0.11, 24), 0xa8adb4),
    // calipers
    ...[-1, 1].map((sx) => col(rbox(0.035, 0.11, 0.06, 0.012, sx * 0.095, WHEEL_R + 0.1, FRONT_Z + 0.09), 0xd0392b)),
    col(rbox(0.03, 0.06, 0.08, 0.01, -0.095, WHEEL_R + 0.03, REAR_Z - 0.1), 0xd0392b),
    // chain + sprocket
    col(rbox(0.012, 0.05, 0.52, 0.01, -0.11, 0.33, 0.46), 0x3a3a3a),
    col(tube([-0.115, 0.4, 0.2], [-0.105, 0.4, 0.2], 0.05, 0.05, 16), 0x555555),
    // foot pegs + rear sets
    ...[-1, 1].map((sx) => col(tube([sx * 0.12, 0.47, 0.16], [sx * 0.2, 0.47, 0.17], 0.012), alu)),
    // mirror stems + plate holder
    ...(naked ? [] : [-1, 1].map((sx) => col(tube([sx * 0.2, 0.93, -0.74], [sx * 0.27, 1.0, -0.72], 0.008), black))),
    col(rbox(0.1, 0.2, 0.012, 0.004, 0, 0.88, 0.93), black),
  ]);
  const plastic = mergeGeometries([
    ...[-1, 1].map((sx) => (naked ? col(ellipsoid(0.05, 0.035, 0.02, sx * 0.36, 1.2, -0.5), 0x15161a) : col(ellipsoid(0.055, 0.03, 0.04, sx * 0.29, 1.01, -0.72), 0x15161a))),   // mirrors
    ...[-1, 1].map((sx) => (naked ? col(tube([sx * 0.29, 1.03, -0.47], [sx * 0.36, 1.03, -0.46], 0.019), 0x111111) : col(tube([sx * 0.27, 0.93, -0.44], [sx * 0.33, 0.93, -0.43], 0.019), 0x111111))),   // grips
    naked
      ? col(new THREE.CylinderGeometry(WHEEL_R + 0.035, WHEEL_R + 0.035, 0.13, 18, 1, true, 1.1, 1.6).rotateZ(Math.PI / 2).translate(0, WHEEL_R, FRONT_Z), 0x15161a)   // curved front mudguard
      : col(rbox(0.2, 0.04, 0.32, 0.02, 0, 0.64, -0.72), 0x15161a),                                                 // front mudguard
    col(rbox(0.13, 0.05, 0.28, 0.02, 0, 0.73, 0.82), 0x15161a),                                                   // hugger
    col(rbox(0.11, 0.07, 0.008, 0.003, 0, 0.84, 0.938), 0xf2f2f2),                                                // number plate
    // superbike aero: carbon winglets on both sides of the fairing nose
    ...(superb ? [-1, 1].flatMap((sx) => [0, 1].map((k) => {
      const g = new RoundedBoxGeometry(0.14, 0.012, 0.11, 1, 0.005);
      g.rotateZ(sx * (0.16 + k * 0.08)).rotateY(sx * 0.12);
      return col(T(g, sx * (0.27 + k * 0.005), 0.83 + k * 0.055, -0.74 + k * 0.03), 0x1a1c20);
    })) : []),
    ...(superb ? [-1, 1].map((sx) => col(rbox(0.012, 0.075, 0.13, 0.004, sx * 0.335, 0.86, -0.72), 0x1a1c20)) : []),   // end plates
    naked ? col(rbox(0.13, 0.07, 0.05, 0.015, 0, 1.03, -0.62), 0x1b1b1b) : col(T(new THREE.CylinderGeometry(0.035, 0.035, 0.02, 14).rotateX(Math.PI / 2), 0, 0.98, -0.62), 0x1b1b1b), // dash
  ]);
  // lights sit on the fairing surface: find how far forward the nose reaches at (x, y)
  const bp = body.attributes.position;
  const frontZ = (x, y) => { let z = 0; for (let i = 0; i < bp.count; i++) if (Math.abs(bp.getX(i) - x) < 0.025 && Math.abs(bp.getY(i) - y) < 0.025) z = Math.min(z, bp.getZ(i)); return z; };
  // dark headlight housings around the projectors
  const housings = naked ? mergeGeometries([
    col(lathe([[0, 0], [0.09, 0.0], [0.095, 0.03], [0.085, 0.1], [0.05, 0.13], [0, 0.14]], 20).rotateX(Math.PI / 2).translate(0, 0.9, -0.835), 0x9aa0a8),   // chrome bowl
    ...[-1, 1].map((sx) => col(tube([sx * 0.085, 0.86, -0.66], [sx * 0.1, 0.9, -0.72], 0.012), 0x2a2c30)),                                            // brackets
  ]) : mergeGeometries([-1, 1].map((sx) => { const z = frontZ(sx * 0.08, 0.79); return col(ellipsoid(0.06, 0.03, 0.03, sx * 0.08, 0.79, z + 0.018, 16, 10), 0x0d0f14); }));
  const lights = naked ? mergeGeometries([
    col(ellipsoid(0.082, 0.082, 0.014, 0, 0.9, -0.835, 20, 8), 0xfff6e6),
    col(ellipsoid(0.05, 0.018, 0.012, 0, 1.075, 0.985, 14, 8), 0xff1608),
  ]) : mergeGeometries([
    ...[-1, 1].map((sx) => { const z = frontZ(sx * 0.08, 0.79); return col(ellipsoid(0.028, 0.016, 0.02, sx * 0.08, 0.79, z + 0.006, 12, 8), 0xfff6e6); }),
    ...[-1, 1].map((sx) => { const z0 = frontZ(sx * 0.035, 0.75), z1 = frontZ(sx * 0.13, 0.78); return col(beam([sx * 0.035, 0.752, z0 - 0.002], [sx * 0.13, 0.775, z1 - 0.002], 0.01, 0.008), 0xdff0ff); }),   // LED brows
    col(ellipsoid(0.055, 0.018, 0.012, 0, 1.075, 0.985, 14, 8), 0xff1608),
  ]);

  // wheels: tyre (rubber) + rim/hub (metal), front narrower than rear
  const tyre = (w) => strip(new THREE.TorusGeometry(WHEEL_R - 0.055, 0.055, 14, 48).scale(1, 1, w).rotateY(Math.PI / 2));
  const rim = (rimColor) => mergeGeometries([
    col(new THREE.TorusGeometry(WHEEL_R - 0.1, 0.012, 8, 40).rotateY(Math.PI / 2), rimColor),
    col(new THREE.TorusGeometry(WHEEL_R - 0.112, 0.008, 6, 40).rotateY(Math.PI / 2).translate(0.03, 0, 0), rimColor),
    col(new THREE.TorusGeometry(WHEEL_R - 0.112, 0.008, 6, 40).rotateY(Math.PI / 2).translate(-0.03, 0, 0), rimColor),
    // five split spokes
    ...Array.from({ length: 10 }, (_, k) => {
      const a = (k / 10) * Math.PI * 2 + (k % 2 ? 0.12 : -0.12);
      const r0 = 0.05, r1 = WHEEL_R - 0.11;
      const pa = [0, Math.sin(a - (k % 2 ? 0.25 : -0.25)) * r0, Math.cos(a - (k % 2 ? 0.25 : -0.25)) * r0];
      const pb = [0, Math.sin(a) * r1, Math.cos(a) * r1];
      return col(tube(pa, pb, 0.011, 0.008, 6), rimColor);
    }),
    col(tube([-0.06, 0, 0], [0.06, 0, 0], 0.045, 0.045, 14), 0x9aa0a8),
  ]);
  // contact shadow
  const blob = new THREE.CircleGeometry(0.75, 20).rotateX(-Math.PI / 2).scale(0.55, 1, 1.35);
  const out = { body, seat, screen, metal, plastic: mergeGeometries([plastic, housings]), lights, tyreF: tyre(1.1), tyreR: tyre(1.45), rim, rims: new Map(), blob };
  for (const v of Object.values(out)) if (v && v.isBufferGeometry) v.userData.shared = true;
  sharedByKind[kind] = out;
  return out;
}
// Naked bike: no fairing — a sculpted tank, short side covers under the seat, the tail; engine, radiator
// and headers fully on show. A round headlight on brackets and a wide tubular bar instead of clip-ons.
function nakedBody() {
  return loft([
    { z: -0.56, cy: 0.93, w: 0.05, top: 0.03, bot: 0.04, n: 2.4 },
    { z: -0.5, cy: 0.94, w: 0.13, top: 0.08, bot: 0.09, n: 3.0 },
    { z: -0.38, cy: 0.95, w: 0.2, top: 0.13, bot: 0.12, n: 3.4 },
    { z: -0.22, cy: 0.95, w: 0.215, top: 0.15, bot: 0.12, n: 3.4 },
    { z: -0.06, cy: 0.93, w: 0.19, top: 0.12, bot: 0.1, n: 3.2 },
    { z: 0.08, cy: 0.92, w: 0.15, top: 0.06, bot: 0.1, n: 3.0 },
    { z: 0.3, cy: 0.95, w: 0.13, top: 0.05, bot: 0.11, n: 3.0 },
    { z: 0.6, cy: 1.0, w: 0.1, top: 0.06, bot: 0.07, n: 3.2 },
    { z: 0.86, cy: 1.05, w: 0.06, top: 0.045, bot: 0.04, n: 3.0 },
    { z: 0.99, cy: 1.08, w: 0.02, top: 0.02, bot: 0.02, n: 2.4 },
  ], { segments: 36, steps: 5 });
}
function nakedBar(alu, black) {
  return [
    ...[-1, 1].map((sx) => col(tube([sx * 0.05, 0.99, -0.54], [sx * 0.05, 1.04, -0.52], 0.018), black)),          // risers
    col(sweep([[-0.33, 1.03, -0.47], [-0.18, 1.05, -0.52], [0.18, 1.05, -0.52], [0.33, 1.03, -0.47]], 0.012), alu),   // bar
    ...[-1, 1].map((sx) => col(tube([sx * 0.31, 1.035, -0.48], [sx * 0.36, 1.19, -0.5], 0.007), black)),        // mirror stems
  ];
}
// Spinning-wheel blur: two discs either side of the spokes, a radial streak texture (bright hub, smeared
// spokes, solid rim band). Their opacity follows the wheel speed, so the spokes dissolve the way a camera sees them.
let blurDiscGeo = null, blurTex = null;
function wheelBlurParts() {
  if (!blurDiscGeo) {
    const a = new THREE.CircleGeometry(WHEEL_R - 0.062, 28).rotateY(Math.PI / 2).translate(0.04, 0, 0);
    const b = new THREE.CircleGeometry(WHEEL_R - 0.062, 28).rotateY(-Math.PI / 2).translate(-0.04, 0, 0);
    blurDiscGeo = mergeGeometries([a, b]);
    blurDiscGeo.userData.shared = true;
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(200,204,210,1)'); g.addColorStop(0.16, 'rgba(160,164,170,1)'); g.addColorStop(0.2, 'rgba(255,255,255,0.55)');
    g.addColorStop(0.72, 'rgba(255,255,255,0.42)'); g.addColorStop(0.8, 'rgba(255,255,255,0.95)'); g.addColorStop(1, 'rgba(255,255,255,1)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
    // faint concentric streaks
    for (let r = 14; r < 58; r += 3) { ctx.strokeStyle = `rgba(0,0,0,${0.04 + (r % 7) * 0.012})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(64, 64, r, 0, Math.PI * 2); ctx.stroke(); }
    blurTex = new THREE.CanvasTexture(c);
    blurTex.colorSpace = THREE.SRGBColorSpace;
    blurTex.userData.shared = true;
  }
  return { geo: blurDiscGeo, tex: blurTex };
}

function rimGeometry(color) {
  const s = sharedGeometries('sport');
  if (!s.rims.has(color)) { const g = s.rim(color); g.userData.shared = true; s.rims.set(color, g); }
  return s.rims.get(color);
}

// ---------- livery texture (uv: u around the loft starting at the right side going over the top, v front→back) ----------
const liveryCache = new Map();
const BIB_GEO = new THREE.PlaneGeometry(0.17, 0.125);
BIB_GEO.userData.shared = true;
const BLOB_GEO = new THREE.CircleGeometry(0.75, 20).rotateX(-Math.PI / 2).scale(0.55, 1, 1.35);   // contact shadow
BLOB_GEO.userData.shared = true;
const bibCache = new Map();
function bibMaterial(number) {
  if (bibCache.has(number)) return bibCache.get(number);
  const c = document.createElement('canvas');
  c.width = 128; c.height = 96;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f4f4f0';
  ctx.beginPath(); ctx.roundRect(4, 4, 120, 88, 14); ctx.fill();
  ctx.strokeStyle = '#1a1a1a'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#141414'; ctx.font = `bold ${String(number).length > 3 ? 26 : 66}px Inter, Arial, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(String(number), 64, 52);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  const m = new THREE.MeshStandardMaterial({ map: t, transparent: true, alphaTest: 0.5, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  m.userData.shared = true;
  bibCache.set(number, m);
  return m;
}
function liveryTexture(color, accent, number, isCop) {
  const key = [color, accent, number, isCop].join('|');
  if (liveryCache.has(key)) return liveryCache.get(key);
  const W = 512, H = 256;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const ctx = c.getContext('2d');
  const css = (v) => '#' + new THREE.Color(v).getHexString();
  ctx.fillStyle = css(isCop ? 0xf4f4f4 : color); ctx.fillRect(0, 0, W, H);
  // belly + lower sides darker
  ctx.fillStyle = 'rgba(0,0,0,0.85)'; ctx.fillRect(W * 0.68, 0, W * 0.14, H);
  const acc = css(isCop ? 0x1d3c8f : accent);
  // side sweeps: u≈0.07 right side, u≈0.43 left side; top centre stripe at u=0.25
  ctx.fillStyle = acc;
  const sweep = (u0) => { ctx.beginPath(); ctx.moveTo(u0 * W, H * 0.05); ctx.lineTo((u0 + 0.05) * W, H * 0.05); ctx.lineTo((u0 + 0.02) * W, H * 0.75); ctx.lineTo((u0 - 0.03) * W, H * 0.75); ctx.fill(); };
  sweep(0.06); sweep(0.42);
  ctx.fillRect(W * 0.235, 0, W * 0.03, H);
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.fillRect(W * 0.228, 0, W * 0.006, H); ctx.fillRect(W * 0.266, 0, W * 0.006, H);
  if (isCop) {
    // battenburg-ish checks on the sides
    for (let k = 0; k < 8; k++) { ctx.fillStyle = k % 2 ? '#1d3c8f' : '#c8e000'; ctx.fillRect(W * 0.9, H * (0.12 + k * 0.05), W * 0.06, H * 0.05); ctx.fillRect(W * 0.54, H * (0.12 + k * 0.05), W * 0.06, H * 0.05); }
  }
  // race number on both side panels (left side is mirrored by the uv direction)
  const num = (u, mirror) => {
    ctx.save(); ctx.translate(u * W, H * 0.33); if (mirror) ctx.scale(-1, 1);
    ctx.rotate(Math.PI / 2 * (mirror ? -1 : 1));
    ctx.fillStyle = '#fafafa'; ctx.beginPath(); ctx.ellipse(0, 0, 24, 30, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#111'; ctx.font = 'italic 900 34px Arial, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(isCop ? 'P' : String(number), 0, 2);
    ctx.restore();
  };
  num(0.94, false); num(0.56, true);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  liveryCache.set(key, t);
  t.userData.shared = true;
  return t;
}

// ---------- leather grain: pebbled bumps + a few creases, as a tiling normal map ----------
let leatherTex = null;
function leatherNormal() {
  if (leatherTex) return leatherTex;
  const S = 128, hgt = new Float32Array(S * S);
  const rnd = mulberryLite(77);
  // pebbles: soft cells around random points (tileable by wrapping the distance)
  const pts = Array.from({ length: 260 }, () => [rnd() * S, rnd() * S, 2 + rnd() * 2.5]);
  for (const [px, py, r] of pts) {
    const R = Math.ceil(r + 1);
    for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) {
      const x = ((Math.round(px) + dx) % S + S) % S, y = ((Math.round(py) + dy) % S + S) % S;
      const d = Math.hypot(Math.round(px) + dx - px, Math.round(py) + dy - py) / r;
      if (d < 1) hgt[y * S + x] = Math.max(hgt[y * S + x], Math.sqrt(1 - d * d));
    }
  }
  // creases: a few long thin grooves along the limbs
  for (let k = 0; k < 6; k++) {
    const x0 = rnd() * S, w = 0.8 + rnd();
    for (let y = 0; y < S; y++) for (let dx = -3; dx <= 3; dx++) {
      const x = ((Math.round(x0 + Math.sin(y * 0.05 + k) * 4) + dx) % S + S) % S;
      hgt[y * S + x] -= Math.exp(-(dx * dx) / (w * w)) * 0.6;
    }
  }
  const data = new Uint8Array(S * S * 4);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const hx = hgt[y * S + (x + 1) % S] - hgt[y * S + (x + S - 1) % S];
    const hy = hgt[((y + 1) % S) * S + x] - hgt[((y + S - 1) % S) * S + x];
    const n = new THREE.Vector3(-hx * 1.5, -hy * 1.5, 1).normalize();
    const i = (y * S + x) * 4;
    data[i] = (n.x * 0.5 + 0.5) * 255; data[i + 1] = (n.y * 0.5 + 0.5) * 255; data[i + 2] = (n.z * 0.5 + 0.5) * 255; data[i + 3] = 255;
  }
  leatherTex = new THREE.DataTexture(data, S, S);
  leatherTex.wrapS = leatherTex.wrapT = THREE.RepeatWrapping;
  leatherTex.repeat.set(6, 6);
  leatherTex.generateMipmaps = true; leatherTex.minFilter = THREE.LinearMipmapLinearFilter; leatherTex.magFilter = THREE.LinearFilter;
  leatherTex.needsUpdate = true;
  leatherTex.userData.shared = true;
  return leatherTex;
}
function mulberryLite(a) { return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// ---------- two-bone IK ----------
// Root joint at S reaches for T with bones a (root→mid) and b (mid→end), the middle joint bending
// towards `pole`. Writes the root bone's orientation (its -y along the first bone, the second bone
// swinging towards its +z) into outQ, in the same space as S/T, and returns the mid-joint bend angle
// (0 = straight) for mid.rotation.x = -bend.
const _ik = [...Array(8)].map(() => new THREE.Vector3());
const _ikM = new THREE.Matrix4();
function ik2(S, T, pole, a, b, outQ) {
  const [u, v, up, fore, X, Y, Z] = _ik;
  u.subVectors(T, S);
  let d = u.length();
  if (d < 1e-5) u.set(0, -1, 0); else u.divideScalar(d);
  d = Math.min(a + b - 1e-3, Math.max(Math.abs(a - b) + 1e-3, d));
  const cosA = Math.min(1, Math.max(-1, (a * a + d * d - b * b) / (2 * a * d)));
  const sinA = Math.sqrt(1 - cosA * cosA);
  v.copy(pole).addScaledVector(u, -pole.dot(u));
  if (v.lengthSq() < 1e-8) v.set(0, 0, 1).addScaledVector(u, -u.z);
  v.normalize();
  up.copy(u).multiplyScalar(cosA).addScaledVector(v, sinA);                  // root → mid
  fore.copy(u).multiplyScalar(d).addScaledVector(up, -a).normalize();       // mid → end
  Y.copy(up).negate();
  Z.copy(fore).addScaledVector(up, -fore.dot(up));
  if (Z.lengthSq() < 1e-8) Z.copy(v).negate(); else Z.normalize();
  X.crossVectors(Y, Z);
  outQ.setFromRotationMatrix(_ikM.makeBasis(X, Y, Z));
  const cosE = Math.min(1, Math.max(-1, (a * a + b * b - d * d) / (2 * a * b)));
  return Math.PI - Math.acos(cosE);
}

// ---------- rider ----------
const HIP = [0, 1.0, 0.25], NECK = [0, 1.36, -0.27], SHOULDER = [0.2, 1.3, -0.18];
// bone lengths (m) and the contact points on the bike the IK reaches for
const LEG = { thigh: 0.46, shin: 0.45 }, ARM = { upper: 0.28, fore: 0.35 };
const WRIST_COCK = 1.5;
const GRIP = [0.3, 0.945, -0.445], PEG = [0.185, 0.615, 0.285];
function riderGeometries(jacket, helmet, isCop, bikeColor = 0xd8342c, design = 0) {
  const jc = new THREE.Color(jacket);
  const dark = jc.clone().multiplyScalar(0.35);
  // contrast panels: white on coloured leathers, the bike's colour on a white suit
  const light = jc.r + jc.g + jc.b > 2.4;
  const white = isCop ? 0xc8e000 : light ? bikeColor : 0xf2f2f2;
  const leg = isCop ? 0x1b2440 : jc.clone().lerp(new THREE.Color(0x15161a), 0.55).getHex();
  // torso: loft along its own axis, then tilted forward over the tank
  const torso = loft([
    { z: -0.02, w: 0.15, top: 0.1, bot: 0.1, n: 2.6 },
    { z: 0.1, w: 0.14, top: 0.1, bot: 0.11, n: 2.8 },
    { z: 0.22, w: 0.16, top: 0.11, bot: 0.125, n: 3.0 },
    { z: 0.34, w: 0.195, top: 0.115, bot: 0.13, n: 3.2 },
    { z: 0.44, w: 0.21, top: 0.095, bot: 0.115, n: 3.0 },
    { z: 0.5, w: 0.17, top: 0.075, bot: 0.085, n: 2.6 },
    { z: 0.54, w: 0.09, top: 0.05, bot: 0.05, n: 2.2 },
  ], { segments: 48, steps: 9 });
  const tA = new THREE.Vector3(0, 1.0, 0.25), tB = new THREE.Vector3(0, 1.33, -0.17);
  // loft +z (hips → shoulders) onto the hip→shoulder direction; the loft's "bot" side ends up as the back
  torso.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), tB.clone().sub(tA).normalize()));
  torso.translate(tA.x, tA.y, tA.z);
  // side panels white, a darker kidney belt at the waist, a thin accent stripe down the spine
  // soft blends instead of hard per-vertex thresholds, so panel edges stay smooth instead of jagged
  const ss = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
  const cJ = new THREE.Color(jacket), cW = new THREE.Color(white), cMix = new THREE.Color();
  const torsoC = colorBy(torso, (x, y, z) => {
    const side = ss(0.115, 0.15, Math.abs(x)) * ss(1.3, 1.24, y);
    const spine = ss(0.03, 0.015, Math.abs(x)) * ss(1.1, 1.14, y) * ss(-0.22, -0.18, z);
    cMix.copy(cJ).lerp(cW, Math.max(side, spine));
    return cMix.lerp(dark, ss(1.11, 1.08, y) * ss(0.1, 0.14, z)).getHex();
  });
  // aero hump: long and low, it blends into the back instead of sitting on it
  const hump = colorBy(ellipsoid(0.095, 0.05, 0.2, 0, 1.3, -0.04, 20, 12), (x) => (Math.abs(x) < 0.022 ? white : isCop ? 0x1d3c8f : jacket));
  // joints (rider-local, origin = ground under the bike centre)
  const H = HIP, N = NECK;
  const legs = {};
  const sole = 0x121212, bootC = isCop ? 0x111111 : 0xe8e8e8;
  // leather: main colour, a white racing stripe down the outer side, darker panels inside
  const suit = (main, stripe, inner) => (t, out) => (out > 0.97 ? stripe : out < -0.6 ? inner : main);
  const legInner = new THREE.Color(leg).multiplyScalar(0.6).getHex();
  // each bone hangs along -y from its joint; the IK in the rig bends the knee (shin swings to +z)
  for (const sx of [-1, 1]) {
    legs[sx] = {
      thigh: mergeGeometries([
        limb([0, 0, 0], [0, -LEG.thigh, 0], PROF.thigh, suit(leg, white, legInner), { side: sx }),
        col(rbox(0.035, 0.1, 0.05, 0.014, sx * 0.058, -LEG.thigh + 0.02, -0.035), white),          // knee slider
      ]),
      shin: mergeGeometries([
        limb([0, 0, 0], [0, -LEG.shin + 0.16, 0], PROF.shin.map(([t, r]) => [t, r * 1.0]), suit(leg, white, legInner), { side: sx }),
        limb([0, -LEG.shin + 0.2, 0], [0, -LEG.shin - 0.02, 0], PROF.boot.map(([t, r]) => [t, r * 1.12]), (t) => (t < 0.3 ? 0x161618 : bootC), { side: sx }),   // boot shaft
      ]),
      // foot in the ankle frame (level with the bike): heel behind, toe forward and a little down
      foot: limb([0, -0.015, 0.075], [0, -0.05, -0.165], PROF.boot, (t, out, up) => (up > 0.6 ? sole : t > 0.72 ? 0x161618 : bootC), { side: sx }),
    };
  }
  const hips = col(ellipsoid(0.158, 0.112, 0.15, 0, 1.02, 0.25, 24, 14), leg).translate(-H[0], -H[1], -H[2]);
  const body = mergeGeometries([
    torsoC, hump,
    col(capsule([0, 1.33, -0.24], [0, 1.4, -0.31], 0.055), dark.getHex()),         // neck
  ]).translate(-H[0], -H[1], -H[2]);
  const hc = new THREE.Color(helmet);
  const accentC = isCop ? 0x1d3c8f : new THREE.Color(jacket).getHex();
  // full-face shell: longer than wide, chin bar forward, a swoosh in the suit colour
  const shell = colorBy(ellipsoid(0.148, 0.152, 0.178, 0, 1.475, -0.345, 44, 30), (x, y, z) => {
    const fz = z + 0.345, fy = y - 1.475;
    if (fz < -0.07 && fy > -0.075 && fy < 0.07 && Math.abs(x) < 0.13) return 0x0b0c10;   // gasket behind the visor
    if (fy < -0.11) return 0x15161a;                                                         // neck roll
    if (isCop || design === 0) {
      if (Math.abs(fy - 0.02 - fz * 0.35) < 0.025 && fz > -0.05) return accentC;         // side swoosh
      if (Math.abs(x) < 0.028 && fy > 0.02) return accentC;                                // centre stripe
    } else if (design === 1) {
      if (Math.abs(Math.abs(x) - 0.045) < 0.016 && fy > -0.02) return accentC;             // twin racing stripes
      if (Math.abs(Math.abs(x) - 0.045) < 0.026 && fy > -0.02) return 0xf2f2f2;           // with white edges
    } else if (design === 2) {
      if (fy + fz * 0.6 > 0.035) return accentC;                                           // two-tone: crown in the suit colour
      if (fy + fz * 0.6 > 0.015) return 0xf2f2f2;
    } else {
      const a = Math.atan2(x, fz) * 6, r = fy;                                             // flames licking back from the visor
      if (r > -0.02 && Math.sin(a + r * 40) > 0.55 && fz > -0.02) return accentC;
    }
    return hc.getHex();
  });
  const head = mergeGeometries([
    shell,
    col(ellipsoid(0.12, 0.075, 0.11, 0, 1.385, -0.43, 20, 12), hc.clone().multiplyScalar(0.85).getHex()),   // chin bar
    col(rbox(0.06, 0.012, 0.03, 0.005, 0, 1.36, -0.53), 0x2a2c30),                                          // chin vent
    col(rbox(0.12, 0.03, 0.08, 0.012, 0, 1.615, -0.25), isCop ? 0xffffff : 0x15161a),                       // spoiler
  ]).translate(-N[0], -N[1], -N[2]);
  // visor: a slice of a slightly larger shell over the eye port (own glossy material)
  const visor = new THREE.SphereGeometry(1, 24, 10, Math.PI * 1.5 - 0.95, 1.9, 1.2, 0.62).scale(0.153, 0.157, 0.183).translate(0, 1.475, -0.345).translate(-N[0], -N[1], -N[2]);
  const armInner = new THREE.Color(jacket).multiplyScalar(0.55).getHex();
  const upper = mergeGeometries([
    colorBy(ellipsoid(0.074, 0.07, 0.078, 0, 0.005, 0, 20, 14), (x, y) => (y > 0.052 ? white : jacket)),   // shoulder cup (sewn into the suit)
    limb([0, 0, 0], [0, -0.29, 0], PROF.upper, suit(jacket, white, armInner)),
    col(ellipsoid(0.056, 0.036, 0.056, 0, -0.29, 0.016), white),                                  // elbow puck
  ]);
  const glove = 0x141414;
  const fore = mergeGeometries([
    limb([0, 0, 0], [0, -0.26, 0], PROF.fore, (t) => (t > 0.72 ? glove : jacket)),
    col(ellipsoid(0.05, 0.062, 0.046, 0, -0.315, -0.01), glove),                                   // hand
    col(rbox(0.07, 0.03, 0.035, 0.01, 0, -0.3, -0.035), 0x3a3d42),                                // knuckle armour
    col(capsule([0.02, -0.3, -0.02], [0.03, -0.36, -0.05], 0.016), glove),                        // thumb
  ]);
  return { body, hips, legs, head, visor, upper, fore };
}

// ---------- weapons (hang along -y from the hand) ----------
const WEAPON_GEOS = {
  club: () => col(lathe([[0, 0.05], [0.028, 0.04], [0.03, -0.1], [0.05, -0.6], [0.052, -0.7], [0, -0.72]], 12), 0x7a4b25),
  bat: () => col(lathe([[0, 0.06], [0.026, 0.06], [0.03, 0.04], [0.018, 0.0], [0.02, -0.3], [0.036, -0.6], [0.04, -0.8], [0.03, -0.84], [0, -0.845]], 16), 0xd2b07a),
  pipe: () => mergeGeometries([col(tube([0, 0.05, 0], [0, -0.72, 0], 0.024, 0.024, 12), 0x8a9098), col(tube([0, -0.72, 0], [0, -0.8, 0], 0.034, 0.034, 12), 0x6a7078)]),
  crowbar: () => mergeGeometries([col(tube([0, 0.05, 0], [0, -0.62, 0], 0.014, 0.014, 8), 0x2a2a2e), col(new THREE.TorusGeometry(0.06, 0.014, 6, 12, Math.PI).rotateY(Math.PI / 2).translate(0, -0.62, -0.06), 0x2a2a2e), col(tube([0, 0.05, 0], [0, 0.0, 0], 0.016, 0.016, 8), 0xb02020)]),
  chain: () => mergeGeometries(Array.from({ length: 11 }, (_, k) => col(T(new THREE.TorusGeometry(0.032, 0.01, 5, 10).rotateY((k % 2) * Math.PI / 2), 0, -k * 0.066, 0), 0xc8ccd2))),
  baton: () => mergeGeometries([col(tube([0, 0.06, 0], [0, -0.55, 0], 0.017, 0.017, 10), 0x111111), col(tube([0, -0.08, 0], [0, -0.08, -0.12], 0.014, 0.014, 8), 0x111111)]),
};
let weaponGeoCache = null;
export function weaponGeometries() {
  if (!weaponGeoCache) {
    weaponGeoCache = {};
    for (const [k, fn] of Object.entries(WEAPON_GEOS)) { const g = fn(); g.userData.shared = true; weaponGeoCache[k] = g; }
  }
  return weaponGeoCache;
}

let blobTex = null;
function blobTexture() {
  if (blobTex) return blobTex;
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 32);
  g.addColorStop(0, 'rgba(0,0,0,0.6)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 64);
  blobTex = new THREE.CanvasTexture(c);
  blobTex.userData.shared = true;
  return blobTex;
}

// shared materials (never disposed per bike)
let mats = null;
function sharedMaterials(quality) {
  if (mats && mats.quality === quality) return mats;
  const hi = quality !== 'low';
  mats = {
    quality,
    metal: new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.75, roughness: 0.32 }),
    plastic: new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.0, roughness: 0.45 }),
    tyre: new THREE.MeshStandardMaterial({ color: 0x18181a, metalness: 0, roughness: 0.82 }),
    rim: new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.7, roughness: 0.3 }),
    seat: new THREE.MeshStandardMaterial({ color: 0x141416, roughness: 0.75 }),
    glass: hi ? new THREE.MeshPhysicalMaterial({ color: 0x3a4652, metalness: 0.1, roughness: 0.04, transparent: true, opacity: 0.55, clearcoat: 1, side: THREE.DoubleSide, forceSinglePass: true })
      : new THREE.MeshStandardMaterial({ color: 0x3a4652, roughness: 0.1, transparent: true, opacity: 0.6 }),
    lights: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false, color: new THREE.Color(2.2, 2.2, 2.2) }),
    weapon: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.35 }),
    // leather: a soft sheen at grazing angles on high quality
    rider: hi ? new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.0, clearcoat: 0.35, clearcoatRoughness: 0.35, normalMap: leatherNormal(), normalScale: new THREE.Vector2(0.22, 0.22) })
      : new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.48, metalness: 0.08 }),
    helmet: hi ? new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.3, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.08 })
      : new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.25, metalness: 0.15 }),
    blob: new THREE.MeshBasicMaterial({ map: blobTexture(), transparent: true, depthWrite: false }),
    // dark mirrored visor: reflects the sky
    visor: hi ? new THREE.MeshPhysicalMaterial({ color: 0x15171c, metalness: 0.85, roughness: 0.06, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 1.6 })
      : new THREE.MeshStandardMaterial({ color: 0x1a1c22, metalness: 0.8, roughness: 0.12 }),
  };
  for (const m of Object.values(mats)) if (m && m.isMaterial) m.userData.shared = true;
  return mats;
}

export function createBikeModel({ color, accent = 0xffffff, riderColor, helmetColor, quality = 'high', isCop = false, number = 7, kind = 'sport' }) {
  const naked = kind === 'naked';
  // grips: clip-ons low and forward on the sports bike, a wide high bar on the naked bike (rider sits up)
  const grip0 = naked ? [0.31, 1.035, -0.48] : GRIP;
  const M = sharedMaterials(quality);
  const root = new THREE.Group();
  const lean = new THREE.Group();
  root.add(lean);

  const bike = new THREE.Group();
  const front = new THREE.Group(), rear = new THREE.Group();
  const rimCol = isCop ? 0x2a2c30 : new THREE.Color(accent).getHex() === 0xffffff ? 0x1a1a1c : accent;
  const bm = getModel('bike-' + kind);
  const bikeNear = [], bikeFar = [];
  let paint;
  if (bm) {
    // modelled in Blender (tools/blender/bike.py)
    const B = bm.parts, lum = new THREE.Color(accent).getHSL({}).l;
    paint = maskMaterial(B.lack.material, { main: isCop ? 0xf4f4f4 : color, contrast: isCop ? 0x1d3c8f : accent, dark: 0x101215, roughness: 0.3, darkRoughness: 0.42, clearcoat: 1, metalness: 0.2, quality });
    const plain = paletteMaterial({ rim: new THREE.Color(rimCol).multiplyScalar(lum > 0.7 ? 0.8 : 1).getHex() });
    const put = (to, geo, mat, list) => { const m = new THREE.Mesh(geo, mat); to.add(m); if (list) list.push(m); return m; };
    put(bike, B.lack.geometry, paint, bikeNear); put(bike, B.lackFern.geometry, paint, bikeFar);
    put(bike, B.teile.geometry, plain, bikeNear); put(bike, B.teileFern.geometry, plain, bikeFar);
    put(front, B.radVorn.geometry, plain, bikeNear); put(front, B.radVornFern.geometry, plain, bikeFar);
    put(rear, B.radHinten.geometry, plain, bikeNear); put(rear, B.radHintenFern.geometry, plain, bikeFar);
    if (B.glas) put(bike, B.glas.geometry, M.glass, bikeNear);
    put(bike, B.licht.geometry, M.lights);
    if (isCop || number) put(bike, B.nummer.geometry, bibMaterial(isCop ? 'POLIZEI' : number), bikeNear);
    for (const m of bikeFar) m.visible = false;
  } else {
    const g = sharedGeometries(kind);
    const livery = liveryTexture(color, accent, number, isCop);
    paint = quality !== 'low'
      ? new THREE.MeshPhysicalMaterial({ map: livery, metalness: 0.25, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.06 })
      : new THREE.MeshStandardMaterial({ map: livery, metalness: 0.3, roughness: 0.3 });
    bike.add(new THREE.Mesh(g.body, paint), new THREE.Mesh(g.seat, M.seat), new THREE.Mesh(g.metal, M.metal), new THREE.Mesh(g.plastic, M.plastic), new THREE.Mesh(g.lights, M.lights));
    if (g.screen) bike.add(new THREE.Mesh(g.screen, M.glass));
    front.add(new THREE.Mesh(g.tyreF, M.tyre), new THREE.Mesh(rimGeometry(rimCol), M.rim));
    rear.add(new THREE.Mesh(g.tyreR, M.tyre), new THREE.Mesh(rimGeometry(rimCol), M.rim));
  }
  let blurMat = null;
  if (quality !== 'low') {
    const wb = wheelBlurParts();
    blurMat = new THREE.MeshStandardMaterial({ map: wb.tex, color: rimCol, metalness: 0.4, roughness: 0.45, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
    for (const wg of [front, rear]) { const d = new THREE.Mesh(wb.geo, blurMat); d.renderOrder = 1; wg.add(d); }
  }
  front.position.set(0, WHEEL_R, FRONT_Z);
  rear.position.set(0, WHEEL_R, REAR_Z);
  bike.add(front, rear);
  lean.add(bike);

  // nitro flame out of the silencer (additive, only visible while boosting)
  const flameDir = new THREE.Vector3(0.05, 0.52, 0.85).normalize();
  const flameQ = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), flameDir);
  const flame = new THREE.Group();
  for (const [rad, len, c] of [[0.065, 0.62, [0.3, 0.55, 1.7]], [0.035, 0.38, [1.5, 1.6, 1.9]]]) {
    const m = new THREE.Mesh(new THREE.ConeGeometry(rad, len, 12, 1, true).translate(0, len / 2, 0),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(...c), transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }));
    flame.add(m);
  }
  flame.quaternion.copy(flameQ);
  flame.position.set(...(bm ? [0.194, 0.69, 0.9] : [0.19, 0.71, 0.91]));
  flame.visible = false;
  bike.add(flame);

  let copLights = null;
  if (isCop) {
    copLights = [0x2050ff, 0xff2030].map((c, k) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(1.8), toneMapped: false }));
      m.position.set(k ? 0.11 : -0.11, 0.9, bm ? -0.86 : -0.96);
      bike.add(m);
      return m;
    });
  }

  // rider rig: rider (ground origin) > pelvis (hip pivot) > legs, chest > head, shoulders > elbows > hands
  const rg = getModel('rider') ? null : riderGeometries(riderColor, helmetColor, isCop, color, number % 4);   // the generated rider is only the fallback
  const rider = new THREE.Group();
  const pelvis = new THREE.Group();
  pelvis.position.set(...HIP);
  rider.add(pelvis);
  if (rg) pelvis.add(new THREE.Mesh(rg.hips, M.rider));
  const legs = {}, knees = {}, ankles = {};
  for (const sx of [-1, 1]) {
    const lg = new THREE.Group();
    lg.position.set(sx * 0.13, 0, -0.01);
    if (rg) lg.add(new THREE.Mesh(rg.legs[sx].thigh, M.rider));
    const kn = new THREE.Group();
    kn.position.set(0, -LEG.thigh, 0);
    if (rg) kn.add(new THREE.Mesh(rg.legs[sx].shin, M.rider));
    const an = new THREE.Group();
    an.position.set(0, -LEG.shin, 0);
    if (rg) an.add(new THREE.Mesh(rg.legs[sx].foot, M.rider));
    kn.add(an); lg.add(kn);
    pelvis.add(lg);
    legs[sx] = lg; knees[sx] = kn; ankles[sx] = an;
  }
  const chest = new THREE.Group();
  pelvis.add(chest);
  if (rg) chest.add(new THREE.Mesh(rg.body, M.rider));
  // race number bib on the lower back, below the aero hump
  if (rg && !isCop && number && quality !== 'low') {
    const bib = new THREE.Mesh(BIB_GEO, bibMaterial(number));
    bib.position.set(0, 0.222, -0.064);
    bib.rotation.x = -0.904;
    chest.add(bib);
  }
  const head = new THREE.Group();
  head.position.set(NECK[0] - HIP[0], NECK[1] - HIP[1], NECK[2] - HIP[2]);
  if (rg) head.add(new THREE.Mesh(rg.head, M.helmet), new THREE.Mesh(rg.visor, M.visor));
  head.scale.setScalar(0.92);   // a real helmet is about 27 x 32 cm
  chest.add(head);
  const arms = {};
  for (const side of [-1, 1]) {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * SHOULDER[0] - HIP[0], SHOULDER[1] - HIP[1], SHOULDER[2] - HIP[2]);
    const elbow = new THREE.Group();
    elbow.position.set(0, -ARM.upper, 0);
    if (rg) { elbow.add(new THREE.Mesh(rg.fore, M.rider)); shoulder.add(new THREE.Mesh(rg.upper, M.rider)); }
    shoulder.add(elbow);
    chest.add(shoulder);
    const hand = new THREE.Group();
    hand.position.set(0, -ARM.fore, 0);
    elbow.add(hand);
    arms[side] = { shoulder, elbow, hand };
  }
  lean.add(rider);
  const rig = { pelvis, chest, head, legs, knees, ankles, arms };
  const riderModel = rg ? null : createRiderModel({ rider, rig, riderColor, helmetColor, accent, quality, isCop, visorMaterial: M.visor, bibMaterial: isCop ? bibMaterial('POLIZEI') : number ? bibMaterial(number) : null });

  // weapons (one per hand, shown when needed)
  const wg = weaponGeometries();
  const weaponMeshes = {};
  for (const kind of Object.keys(wg)) {
    weaponMeshes[kind] = {};
    for (const side of [-1, 1]) {
      const m = new THREE.Mesh(wg[kind], M.weapon);
      m.rotation.x = 0.4;
      m.visible = false;
      arms[side].hand.add(m);
      weaponMeshes[kind][side] = m;
    }
  }

  // contact shadow
  const blob = new THREE.Mesh(BLOB_GEO, M.blob);
  blob.position.y = 0.03;
  blob.renderOrder = 1;
  root.add(blob);

  root.traverse((o) => { if (o.isMesh && o !== blob && o.material !== M.lights) o.castShadow = true; });

  const state = { wheelRot: 0, t: 0, prevSpeed: 0, accel: 0, headYaw: 0, hang: 0, crash: null, footDown: 1, sprZ: 0, sprV: 0, sprX: 0, sprXV: 0, air: 0, pit: 0, pitV: 0 };
  const ridePose = (side, tuck = 0) => {
    const a = arms[side];
    a.shoulder.rotation.set(1.25 + tuck * 0.25, 0, side * 0.28);
    a.elbow.rotation.set(-1.0 - tuck * 0.35, 0, 0);
  };
  ridePose(-1); ridePose(1);
  const smooth = (cur, target, rate, dt) => cur + (target - cur) * Math.min(1, rate * dt);
  const MAX_LEAN = 0.75;
  const ease = (x) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
  const chestQ = new THREE.Quaternion(), boneQ = new THREE.Quaternion(), invQ = new THREE.Quaternion(), kneeQ = new THREE.Quaternion(), tmpQ = new THREE.Quaternion();
  // ball of the foot on the peg, heel up; flat on the ground at a standstill
  const footRide = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -0.45);
  const footFlat = new THREE.Quaternion(), footQ = new THREE.Quaternion();
  const AX = new THREE.Vector3(1, 0, 0);
  const shoulderR = new THREE.Vector3(), hipR = new THREE.Vector3(), target = new THREE.Vector3(), pole = new THREE.Vector3();
  const wind = new THREE.Vector3(), hit = new THREE.Vector3(), lift = new THREE.Vector3(), stamp = new THREE.Vector3(), tmpV = new THREE.Vector3(), grip = new THREE.Vector3();

  // ---- crash: the rider is thrown off, tumbles and slides along the tarmac, then walks back ----
  function startCrash(r) {
    const side = r.crashSide || 1;
    const v = Math.max(4, r.crashSpeed || 10);
    root.add(rider);                       // leave the falling bike's lean frame
    state.crash = {
      side, ox: 0, oy: HIP[1] - 0.16, oz: 0,   // oy = hip height above lying-flat height
      // velocity relative to the bike root (which decelerates at 20 m/s^2 in the sim)
      vx: side * (1.2 + Math.random() * 1.6), vy: 1.6 + Math.min(3.2, v * 0.07), vz: -Math.min(7, v * 0.18),
      pitch: 0, roll: 0, yaw: 0,
      vPitch: -(4 + Math.random() * 4), vRoll: side * (3 + Math.random() * 5), vYaw: (Math.random() - 0.5) * 3,
      bikeSpin: side * (0.6 + Math.random() * 0.9),
      grounded: false,
    };
  }
  function stepCrash(r, dt) {
    const c = state.crash;
    const t = r.crashT;
    const recover = CRASH_TIME - 0.75;
    // bike: falls on its side, slides and spins around its vertical axis
    const fall = Math.min(1, t * 3.2);
    lean.rotation.z = -c.side * 1.42 * fall * fall;
    lean.rotation.y = c.bikeSpin * (1 - Math.exp(-t * 2.2));
    lean.position.y = 0.16 * fall;
    if (t < recover) {
      const bikeDecel = r.speed > 0 ? 20 : 0;
      c.vy -= 9.81 * dt;
      // the rider's frame (bike root) decelerates faster than the rider: add that back as forward drift
      c.vz -= bikeDecel * dt * 0.3;
      c.ox += c.vx * dt; c.oy += c.vy * dt; c.oz += c.vz * dt;
      if (c.oy <= 0) {
        c.oy = 0;
        if (c.vy < -1.6) { c.vy = -c.vy * 0.32; c.vPitch *= 0.6; c.vRoll *= 0.75; }
        else { c.vy = 0; c.grounded = true; }
      }
      if (c.oy === 0) {
        // sliding friction on the leathers
        const h = Math.hypot(c.vx, c.vz);
        if (h > 0.01) { const k = Math.max(0, h - 6.5 * dt) / h; c.vx *= k; c.vz *= k; }
        c.vPitch *= Math.exp(-dt * 5); c.vYaw *= Math.exp(-dt * 2.5);
        c.vRoll *= Math.exp(-dt * (h > 2 ? 0.9 : 4));   // keeps rolling while sliding fast
      }
      c.pitch += c.vPitch * dt; c.roll += c.vRoll * dt; c.yaw += c.vYaw * dt;
      if (c.grounded) {
        // settle flat: pitch towards lying (-PI/2 = face down along the slide), roll continues with the slide
        const flat = Math.round((c.pitch + Math.PI / 2) / Math.PI) * Math.PI - Math.PI / 2;   // face down or on the back
        c.pitch = smooth(c.pitch, flat, 4, dt);
      }
      if (c.oz < -9) { c.oz = -9; c.vz = Math.max(0, c.vz); }
      // the body pivots around the hips, which end up just above the tarmac
      rider.position.set(c.ox, c.oy + 0.16 - HIP[1], c.oz);
      pelvis.rotation.set(c.pitch, c.yaw, c.roll, 'YXZ');
      // limp limbs: flail in the air, trail while sliding
      const air = c.oy > 0.05 ? 1 : 0.25;
      for (const s of [-1, 1]) {
        const a = arms[s];
        const f = Math.sin(state.t * 13 + s) * air;
        a.shoulder.rotation.set(2.4 + f * 0.6, 0, s * (1.1 + f * 0.4));
        a.elbow.rotation.set(-0.35 - Math.abs(f) * 0.4, 0, 0);
        legs[s].rotation.set(0.9 + Math.sin(state.t * 11 + s * 2) * 0.35 * air, 0, s * (0.35 + 0.15 * air));
        knees[s].rotation.set(-0.5 - Math.max(0, Math.sin(state.t * 9 + s)) * 0.7 * air, 0, 0);
        ankles[s].rotation.set(0.2, 0, 0);
      }
      chest.rotation.set(0.2, 0, 0);
      head.rotation.set(0.3, 0, 0);
      c.lastPos = rider.position.clone();
      c.lastRot = pelvis.rotation.clone();
    } else {
      // get up and walk back to the bike, which is picked up again
      const k = Math.min(1, (t - recover) / 0.75);
      const e = k * k * (3 - 2 * k);
      const lp = c.lastPos || rider.position;
      const lr = c.lastRot || pelvis.rotation;
      rider.position.set(lp.x * (1 - e), lp.y * (1 - e) + Math.abs(Math.sin(k * Math.PI * 3)) * 0.06 * (1 - e), lp.z * (1 - e));
      if (k > 0.98) rider.position.set(0, 0, 0);
      const up2 = Math.min(1, k * 2.5);
      pelvis.rotation.set(lr.x * (1 - up2), lr.y * (1 - e), 0, 'YXZ');
      lean.rotation.z *= 1 - e;
      lean.rotation.y *= 1 - e;
      lean.position.y *= 1 - e;
      // walking: upright upper body, head level, arms swinging against the legs; back into the
      // riding crouch only in the last moment as he swings onto the bike
      const walkW = 1 - ease((k - 0.62) / 0.38);
      chest.rotation.set(0.85 * walkW, 0, 0);
      head.rotation.set(-0.68 * walkW, 0, 0);
      for (const s of [-1, 1]) {
        ridePose(s);
        const ph = Math.sin(k * Math.PI * 6 + s * 1.6);
        const a = arms[s];
        a.shoulder.rotation.set(1.25 + (0.05 + ph * 0.35 - 1.25) * walkW, 0, s * (0.28 - 0.18 * walkW));
        a.elbow.rotation.set(-1.0 + 0.7 * walkW, 0, 0);
        legs[s].rotation.set(-ph * 0.45 * (1 - e), 0, 0);
        knees[s].rotation.set(-Math.max(0, -Math.cos(k * Math.PI * 6 + s * 1.6)) * 0.8 * (1 - e), 0, 0);
        ankles[s].rotation.set(0, 0, 0);
      }
    }
  }
  function endCrash() {
    lean.add(rider);
    rider.position.set(0, 0, 0);
    pelvis.rotation.set(0, 0, 0);
    lean.rotation.y = 0;
    lean.position.y = 0;
    state.crash = null;
  }

  function update(r, dt, { cockpit = false, look = null } = {}) {
    state.t += dt;
    state.wheelRot -= (r.speed * dt) / WHEEL_R;
    front.rotation.x = rear.rotation.x = state.wheelRot;
    if (blurMat) { blurMat.opacity = Math.min(0.88, Math.max(0, (Math.abs(r.speed) - 3) / 14)); blurMat.visible = blurMat.opacity > 0.01; }
    root.rotation.order = 'YXZ';
    if (dt > 0) {
      state.accel = smooth(state.accel, (r.speed - state.prevSpeed) / dt, 6, dt);
      state.prevSpeed = r.speed;
    }

    for (const side of [-1, 1]) {
      const kind = r.weapon || (r.isCop ? 'baton' : null);
      const holdSide = r.punchSide || 1;
      for (const k of Object.keys(weaponMeshes)) weaponMeshes[k][side].visible = k === kind && side === holdSide;
    }

    if (r.state === 'crash') {
      if (!state.crash) startCrash(r);
      stepCrash(r, dt);
      rider.visible = !cockpit;
      return;
    }
    if (state.crash) endCrash();

    const wob = r.wobble ? Math.sin(state.t * 30) * 0.03 * r.wobble : 0;
    lean.rotation.z = -r.lean + wob;
    // suspension: the nose dives under braking and the tail squats under power, with a damped rebound
    // back on the ground after a jump: the fork takes the hit
    if (state.air > 0.1 && !(r.air > 0.02)) state.pitV -= Math.min(1.1, 0.35 + state.air * 0.5);
    state.air = r.air || 0;
    if (dt > 0 && dt < 0.1) {
      const want = state.air > 0.12 ? 0.05 : Math.max(-0.04, Math.min(0.022, state.accel * 0.0026));
      state.pitV += (90 * (want - state.pit) - 11 * state.pitV) * dt;
      state.pit += state.pitV * dt;
    }
    lean.rotation.x = state.pit;
    front.rotation.y = -r.lean * 0.15;   // steering follows the lean a little

    // ---- body language ----
    const L = Math.max(-1, Math.min(1, r.lean / MAX_LEAN));       // +1 = hard right
    state.hang = smooth(state.hang, L, 5, dt);
    const hang = state.hang, inside = Math.sign(hang) || 1, ah = Math.abs(hang);
    const speedF = Math.min(1, r.speed / 70);
    const braking = Math.max(0, Math.min(1, -state.accel / 14));
    const tuck = Math.max(0, speedF * 1.2 - 0.25) * (1 - braking) * (1 - ah * 0.6);
    // hang off: hips slide to the inside of the seat, upper body drops further into the turn
    rider.position.set(hang * 0.085, -ah * 0.025, 0);
    pelvis.rotation.set(0, -hang * 0.12, -hang * 0.16);
    const bob = Math.sin(state.t * (5 + speedF * 9)) * 0.006 * (0.3 + speedF);
    pelvis.position.set(HIP[0], HIP[1] + bob, HIP[2]);
    // tuck behind the screen at speed, sit up when braking
    // at a standstill (grid, countdown) the left foot goes down on the tarmac and the rider sits up
    state.footDown = smooth(state.footDown, r.speed < 1.5 ? 1 : 0, r.speed < 1.5 ? 3 : 6, dt);
    const fd = state.footDown;
    let chestX = (naked ? 0.3 - tuck * 0.08 : -tuck * 0.2) + braking * 0.16 + fd * 0.12, chestY = 0, chestZ = -hang * 0.11 + fd * 0.04;
    // body mass: the upper body lags behind quick changes of lean and speed and settles with a little overshoot
    if (dt > 0 && dt < 0.1) {
      state.sprV += (70 * (hang - state.sprZ) - 10 * state.sprV) * dt;
      state.sprZ += state.sprV * dt;
      const ax = Math.max(-1, Math.min(1, state.accel / 12));
      state.sprXV += (55 * (ax - state.sprX) - 9 * state.sprXV) * dt;
      state.sprX += state.sprXV * dt;
    }
    chestZ += (hang - state.sprZ) * 0.35;     // lags: less into the turn while the lean is still building
    chestX += state.sprX * 0.05;               // pushed back when accelerating, thrown forward when braking
    // kick: lean away from the kicking leg for balance
    if (r.kickT > 0 && r.kickSide) { const p = 1 - r.kickT / 0.46; chestZ += -r.kickSide * Math.sin(Math.min(1, p / 0.6) * Math.PI) * 0.16; }
    // hit: jerk and shake (before the IK, so the hands stay on the bars)
    if (r.hitFlash > 0) { chestZ += Math.sin(r.hitFlash * 30) * 0.12; chestX += r.hitFlash * 0.25; }

    // punch: the chest winds up away from the target, then twists into the swing
    const punching = r.punchSide && r.punchT > 0;
    const pp = punching ? 1 - r.punchT / 0.38 : 0;
    const heavy = r.weapon === 'bat' || r.weapon === 'pipe' || r.weapon === 'crowbar';
    if (punching) {
      const twist = pp < 0.3 ? Math.sin((pp / 0.3) * Math.PI / 2) * 0.35 : pp < 0.55 ? 0.35 - Math.sin(((pp - 0.3) / 0.25) * Math.PI / 2) * 0.85 : -0.5 * (1 - ease((pp - 0.55) / 0.45));
      // shoulders turn well into the swing, the hips follow a little, the bike rolls against the throw
      chestY += -r.punchSide * twist * (heavy ? 0.9 : 0.75);
      chestZ += r.punchSide * twist * 0.16;
      chestX += -Math.abs(twist) * 0.08;
      pelvis.rotation.y += -r.punchSide * twist * 0.18;
      lean.rotation.z += -r.punchSide * twist * 0.035;
    }
    chest.rotation.set(chestX, chestY, chestZ);

    if (!cockpit) {
      // ---- IK: hands on the grips, balls of the feet on the pegs ----
      const pq = pelvis.quaternion;
      chestQ.copy(pq).multiply(chest.quaternion);
      for (const side of [-1, 1]) {
        // arms
        const a = arms[side];
        shoulderR.copy(a.shoulder.position).applyQuaternion(chestQ).add(pelvis.position);
        target.set(side * grip0[0], grip0[1], grip0[2]).sub(rider.position);
        grip.copy(target);
        // elbows out and down, the inside one tucked in while hanging off
        pole.set(side * (0.75 - (side === inside ? ah * 0.35 : -ah * 0.2)), -0.55, 0.35);
        if (punching && r.punchSide === side) {
          // wind up: fist pulled back over the shoulder, elbow high; strike: arm whips out sideways
          wind.copy(shoulderR).add(tmpV.set(side * 0.1, heavy ? 0.3 : 0.12, heavy ? 0.22 : 0.16));
          hit.copy(shoulderR).add(tmpV.set(side * 0.6, heavy ? 0.02 : -0.04, heavy ? -0.2 : -0.1));
          if (pp < 0.3) {
            const w = Math.sin((pp / 0.3) * Math.PI / 2);
            target.lerp(wind, w); pole.lerp(tmpV.set(side * 0.5, 0.7, 0.5), w);
          } else if (pp < 0.55) {
            const w = (pp - 0.3) / 0.25, e2 = w * w;     // accelerate into the hit
            target.copy(wind).lerp(hit, e2); pole.set(side * 0.5, 0.7, 0.5).lerp(tmpV.set(0, -0.4, 1), e2);
          } else {
            const e2 = ease((pp - 0.55) / 0.45);
            target.copy(hit).lerp(grip, e2);
            pole.set(0, -0.4, 1).lerp(tmpV.set(side * 0.75, -0.55, 0.35), e2);
          }
        }
        const bendA = ik2(shoulderR, target, pole.normalize(), ARM.upper, ARM.fore, boneQ);
        a.shoulder.quaternion.copy(invQ.copy(chestQ).invert()).multiply(boneQ);
        a.elbow.rotation.set(-bendA, 0, 0);

        // legs
        hipR.copy(legs[side].position).applyQuaternion(pq).add(pelvis.position);
        target.set(side * PEG[0], PEG[1], PEG[2]).sub(rider.position);
        // knees forward against the tank; the inside knee opens out towards the kerb
        const kneeOut = side === inside ? ah : 0;
        pole.set(side * (0.25 + kneeOut * 1.4), 0.1, -1);
        if (side === -1 && fd > 0.01) {
          target.lerp(tmpV.set(-0.4, 0.075, 0.12).sub(rider.position), fd);
          pole.lerp(tmpV.set(-0.7, 0.2, -1), fd);
        }
        if (r.kickT > 0 && r.kickSide === side) {
          const p = 1 - r.kickT / 0.46;
          lift.set(side * 0.14, 0.24, -0.2).add(target);
          stamp.set(side * 0.78, 0.1, -0.02).add(target);
          if (p < 0.35) target.lerp(lift, Math.sin((p / 0.35) * Math.PI / 2));
          else if (p < 0.6) { const w = (p - 0.35) / 0.25; target.copy(lift).lerp(stamp, w * w); }
          else target.lerp(stamp, 1 - ease((p - 0.6) / 0.4));
          pole.set(side * 1, 0.5, -0.6);
        }
        const bendL = ik2(hipR, target, pole.normalize(), LEG.thigh, LEG.shin, boneQ);
        legs[side].quaternion.copy(invQ.copy(pq).invert()).multiply(boneQ);
        knees[side].rotation.set(-bendL, 0, 0);
        // foot stays level with the bike (toe slightly down), whatever the knee does
        kneeQ.copy(boneQ).multiply(tmpQ.setFromAxisAngle(AX, -bendL));
        footQ.copy(footRide).slerp(footFlat, side === -1 ? fd : 0);
        ankles[side].quaternion.copy(kneeQ.invert()).multiply(footQ);
      }
    }

    // wrist: cocked back during the wind-up (the weapon lies over the shoulder), snaps through at the hit
    {
      let cock = 0;
      if (punching) {
        if (pp < 0.3) cock = Math.sin((pp / 0.3) * Math.PI / 2);
        else if (pp < 0.55) { const w = (pp - 0.3) / 0.25; cock = 1 - w * w * 1.25; }
        else cock = -0.25 * (1 - ease((pp - 0.55) / 0.45));
      }
      const holdSide = r.punchSide || 1;
      for (const k in weaponMeshes) weaponMeshes[k][holdSide].rotation.x = 0.4 + cock * WRIST_COCK * (heavy ? 1 : 0.7);
    }

    // head: watch the closest rival / the punch target, otherwise look into the turn
    let yaw = -hang * 0.45;
    if (r.punchT > 0 && r.punchSide) yaw = -r.punchSide * 0.9;
    else if (look != null) yaw = look;
    state.headYaw = smooth(state.headYaw, Math.max(-1.2, Math.min(1.2, yaw)), 7, dt);
    // eyes towards level: the head rolls back against part of the bike's lean
    head.rotation.set(-tuck * 0.15 + braking * 0.1 - chestX * 0.6, state.headYaw - chestY, -chestZ * 0.6 + r.lean * 0.35, 'YXZ');

    // nitro flame flicker
    flame.visible = !!r.boost;
    if (r.boost) {
      const f = 0.75 + Math.random() * 0.5;
      flame.scale.set(1 + Math.random() * 0.2, f, 1 + Math.random() * 0.2);
    }
    rider.visible = !cockpit;
    if (copLights) {
      const on = Math.floor(state.t * 6) % 2;
      copLights[0].visible = on === 0; copLights[1].visible = on === 1;
    }
  }

  let isFar = false;
  function setFar(v) {
    if (v === isFar) return;
    isFar = v;
    if (riderModel) riderModel.setFar(v);
    if (bikeFar.length) { for (const m of bikeNear) m.visible = !v; for (const m of bikeFar) m.visible = v; }
  }
  function dispose() {
    if (riderModel) riderModel.dispose();
    if (rg) { rg.body.dispose(); rg.hips.dispose(); rg.head.dispose(); rg.visor.dispose(); for (const s of [-1, 1]) for (const k of ['thigh', 'shin', 'foot']) rg.legs[s][k].dispose(); }
    for (const s of [-1, 1]) arms[s].shoulder.traverse((o) => { if (o.isMesh && !o.geometry.userData.shared) o.geometry.dispose(); });
    paint.dispose();
    if (blurMat) blurMat.dispose();
    flame.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } });
    if (copLights) copLights.forEach((m) => { m.geometry.dispose(); m.material.dispose(); });
  }
  return { root, update, dispose, rider, bike, kind, rig, setFar, headPos: bm ? (naked ? [0, 0.93, -0.84] : [0, 0.8, -1.02]) : naked ? [0, 0.9, -0.86] : [0, 0.79, -1.07], tailPos: bm ? (kind === 'super' ? [0, 1.064, 1.0] : [0, 1.012, 0.985]) : [0, 1.075, 1.0] };
}
