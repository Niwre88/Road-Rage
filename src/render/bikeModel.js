// Detailed procedural sport bike + rider. Local axes: forward = -z, up = +y, right = +x. Origin = ground under the bike centre.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { CRASH_TIME } from '../game/combat.js';
import { loft, lathe } from './loft.js';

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
const rbox = (w, h, d, r, x, y, z) => T(new RoundedBoxGeometry(w, h, d, 2, r), x, y, z);
const ellipsoid = (rx, ry, rz, x, y, z, ws = 16, hs = 12) => T(new THREE.SphereGeometry(1, ws, hs).scale(rx, ry, rz), x, y, z);

// ---------- shared bike geometry ----------
let shared = null;
function sharedGeometries() {
  if (shared) return shared;
  // fairing + tank + tail as one smooth loft (painted with the livery)
  const body = loft([
    { z: -1.05, cy: 0.80, w: 0.04, top: 0.04, bot: 0.04, n: 2.2 },
    { z: -0.98, cy: 0.80, w: 0.14, top: 0.12, bot: 0.12, n: 2.4 },
    { z: -0.84, cy: 0.80, w: 0.21, top: 0.17, bot: 0.14, n: 2.6 },
    { z: -0.66, cy: 0.80, w: 0.24, top: 0.18, bot: 0.15, n: 2.8 },
    { z: -0.44, cy: 0.74, w: 0.25, top: 0.26, bot: 0.20, n: 2.9 },
    { z: -0.28, cy: 0.70, w: 0.245, top: 0.33, bot: 0.31, n: 2.9 },
    { z: -0.08, cy: 0.72, w: 0.215, top: 0.30, bot: 0.30, n: 2.9 },
    { z: 0.12, cy: 0.80, w: 0.15, top: 0.16, bot: 0.22, n: 2.6 },
    { z: 0.34, cy: 0.88, w: 0.12, top: 0.08, bot: 0.12, n: 2.5 },
    { z: 0.62, cy: 0.95, w: 0.11, top: 0.07, bot: 0.09, n: 2.4 },
    { z: 0.86, cy: 1.01, w: 0.07, top: 0.05, bot: 0.05, n: 2.2 },
    { z: 0.98, cy: 1.04, w: 0.025, top: 0.025, bot: 0.025, n: 2.0 },
  ], { segments: 32, steps: 4 });
  const seat = loft([
    { z: -0.04, cy: 0.98, w: 0.10, top: 0.02, bot: 0.03 },
    { z: 0.08, cy: 0.985, w: 0.14, top: 0.045, bot: 0.04 },
    { z: 0.30, cy: 0.99, w: 0.12, top: 0.04, bot: 0.04 },
    { z: 0.40, cy: 1.03, w: 0.09, top: 0.04, bot: 0.03 },
    { z: 0.52, cy: 1.03, w: 0.06, top: 0.03, bot: 0.02 },
  ], { segments: 20, steps: 3 });
  const screen = loft([
    { z: -0.93, cy: 0.94, w: 0.10, top: 0.015, bot: 0.012 },
    { z: -0.80, cy: 0.98, w: 0.15, top: 0.05, bot: 0.012 },
    { z: -0.66, cy: 1.03, w: 0.16, top: 0.05, bot: 0.015 },
    { z: -0.58, cy: 1.03, w: 0.15, top: 0.02, bot: 0.015 },
  ], { segments: 20, steps: 3 });

  // metal parts (vertex coloured)
  const gold = 0xc9a24a, alu = 0xb8bec6, dark = 0x2a2c30, ti = 0x9aa3ad, black = 0x111214;
  const metal = mergeGeometries([
    ...[-1, 1].map((sx) => col(tube([sx * 0.085, 0.64, -0.635], [sx * 0.085, 0.99, -0.53], 0.027), gold)),        // fork tubes
    ...[-1, 1].map((sx) => col(tube([sx * 0.085, WHEEL_R, FRONT_Z], [sx * 0.085, 0.66, -0.628], 0.036, 0.034), black)), // sliders
    col(rbox(0.24, 0.04, 0.09, 0.015, 0, 0.99, -0.54), alu),                                                     // top clamp
    ...[-1, 1].map((sx) => col(tube([sx * 0.09, 0.96, -0.5], [sx * 0.31, 0.93, -0.44], 0.014), alu)),          // clip-ons
    col(tube([-0.04, 0.42, 0.25], [0.04, 0.42, 0.25], 0.05), dark),                                              // swingarm pivot
    ...[-1, 1].map((sx) => {                                                                                       // swingarm (pivot → axle)
      const g = new RoundedBoxGeometry(0.04, 0.1, 0.5, 2, 0.02);
      g.scale(1, 1, 1).rotateX(Math.atan2(0.42 - WHEEL_R, REAR_Z - 0.25));
      return col(T(g, sx * 0.105, (0.42 + WHEEL_R) / 2, (0.25 + REAR_Z) / 2), alu);
    }),
    col(tube([-0.13, WHEEL_R, REAR_Z], [0.13, WHEEL_R, REAR_Z], 0.022), alu),                                     // rear axle
    col(tube([-0.13, WHEEL_R, FRONT_Z], [0.13, WHEEL_R, FRONT_Z], 0.02), alu),
    col(rbox(0.30, 0.30, 0.42, 0.05, 0, 0.42, -0.06), dark),                                                      // engine
    col(rbox(0.33, 0.12, 0.22, 0.03, 0, 0.62, -0.16), 0x3a3d42),                                                  // cylinder head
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
    ...[-1, 1].map((sx) => col(tube([sx * 0.2, 0.93, -0.74], [sx * 0.27, 1.0, -0.72], 0.008), black)),
    col(rbox(0.1, 0.2, 0.012, 0.004, 0, 0.88, 0.93), black),
  ]);
  const plastic = mergeGeometries([
    ...[-1, 1].map((sx) => col(ellipsoid(0.055, 0.03, 0.04, sx * 0.29, 1.01, -0.72), 0x15161a)),                  // mirrors
    ...[-1, 1].map((sx) => col(tube([sx * 0.27, 0.93, -0.44], [sx * 0.33, 0.93, -0.43], 0.019), 0x111111)),       // grips
    col(rbox(0.2, 0.04, 0.32, 0.02, 0, 0.64, -0.72), 0x15161a),                                                   // front mudguard
    col(rbox(0.13, 0.05, 0.28, 0.02, 0, 0.73, 0.82), 0x15161a),                                                   // hugger
    col(rbox(0.11, 0.07, 0.008, 0.003, 0, 0.84, 0.938), 0xf2f2f2),                                                // number plate
    col(T(new THREE.CylinderGeometry(0.035, 0.035, 0.02, 14).rotateX(Math.PI / 2), 0, 0.98, -0.62), 0x1b1b1b), // dash
  ]);
  const lights = mergeGeometries([
    ...[-1, 1].map((sx) => col(ellipsoid(0.055, 0.022, 0.02, sx * 0.075, 0.82, -0.975, 14, 8), 0xfff6e6)),
    col(ellipsoid(0.06, 0.02, 0.012, 0, 1.03, 0.975, 14, 8), 0xff1608),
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
  shared = { body, seat, screen, metal, plastic, lights, tyreF: tyre(1.1), tyreR: tyre(1.45), rim, rims: new Map(), blob };
  for (const v of Object.values(shared)) if (v && v.isBufferGeometry) v.userData.shared = true;
  return shared;
}
function rimGeometry(color) {
  const s = sharedGeometries();
  if (!s.rims.has(color)) { const g = s.rim(color); g.userData.shared = true; s.rims.set(color, g); }
  return s.rims.get(color);
}

// ---------- livery texture (uv: u around the loft starting at the right side going over the top, v front→back) ----------
const liveryCache = new Map();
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

// ---------- rider ----------
const HIP = [0, 1.0, 0.25], NECK = [0, 1.36, -0.27], SHOULDER = [0.2, 1.3, -0.18];
function riderGeometries(jacket, helmet, isCop) {
  const jc = new THREE.Color(jacket);
  const dark = jc.clone().multiplyScalar(0.35);
  const white = isCop ? 0xc8e000 : 0xf2f2f2;
  const leg = isCop ? 0x1b2440 : jc.clone().lerp(new THREE.Color(0x15161a), 0.55).getHex();
  // torso: loft along its own axis, then tilted forward over the tank
  const torso = loft([
    { z: 0, w: 0.15, top: 0.11, bot: 0.1 },
    { z: 0.12, w: 0.14, top: 0.1, bot: 0.11 },
    { z: 0.3, w: 0.18, top: 0.11, bot: 0.13 },
    { z: 0.44, w: 0.2, top: 0.09, bot: 0.11 },
    { z: 0.52, w: 0.12, top: 0.06, bot: 0.06 },
  ], { segments: 20, steps: 3 });
  const tA = new THREE.Vector3(0, 1.0, 0.25), tB = new THREE.Vector3(0, 1.33, -0.17);
  // loft +z (hips → shoulders) onto the hip→shoulder direction; the loft's "bot" side ends up as the back
  torso.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), tB.clone().sub(tA).normalize()));
  torso.translate(tA.x, tA.y, tA.z);
  const torsoC = colorBy(torso, (x, y, z) => (Math.abs(x) > 0.13 && y < 1.28 ? white : jacket));
  const hump = colorBy(ellipsoid(0.13, 0.08, 0.16, 0, 1.36, 0.02), () => (isCop ? 0x1d3c8f : jacket));
  // joints (rider-local, origin = ground under the bike centre)
  const H = HIP, N = NECK;
  const legs = {};
  for (const sx of [-1, 1]) {
    const J = [sx * 0.13, H[1], H[2] - 0.01];
    legs[sx] = mergeGeometries([
      col(capsule([sx * 0.13, 1.0, 0.24], [sx * 0.21, 0.84, -0.22], 0.078), leg),
      col(capsule([sx * 0.21, 0.84, -0.22], [sx * 0.19, 0.5, 0.1], 0.062), leg),
      col(rbox(0.05, 0.03, 0.1, 0.012, sx * 0.255, 0.8, -0.2), white),                    // knee slider
      col(capsule([sx * 0.19, 0.46, -0.02], [sx * 0.19, 0.47, 0.16], 0.055), 0x121212),  // boot
      col(capsule([sx * 0.19, 0.5, 0.1], [sx * 0.19, 0.6, 0.06], 0.058), isCop ? 0x111111 : 0xe8e8e8), // boot top
    ]).translate(-J[0], -J[1], -J[2]);
  }
  const hips = col(ellipsoid(0.17, 0.13, 0.16, 0, 1.02, 0.25), leg).translate(-H[0], -H[1], -H[2]);
  const body = mergeGeometries([
    torsoC, hump,
    col(capsule([0, 1.33, -0.24], [0, 1.4, -0.31], 0.055), dark.getHex()),         // neck
  ]).translate(-H[0], -H[1], -H[2]);
  const hc = new THREE.Color(helmet);
  const head = mergeGeometries([
    colorBy(ellipsoid(0.15, 0.155, 0.17, 0, 1.47, -0.36, 24, 18), (x, y, z) => {
      // visor opening at the front, a contrast stripe over the top
      const fz = z + 0.36, fy = y - 1.47;
      if (fz < -0.08 && fy > -0.06 && fy < 0.06 && Math.abs(x) < 0.12) return 0x0b0d12;
      if (Math.abs(x) < 0.03 && fy > 0) return isCop ? 0x1d3c8f : jacket;
      return hc.getHex();
    }),
    col(ellipsoid(0.13, 0.07, 0.1, 0, 1.37, -0.42), hc.clone().multiplyScalar(0.8).getHex()),     // chin bar
    col(rbox(0.12, 0.03, 0.08, 0.012, 0, 1.6, -0.26), isCop ? 0xffffff : 0x15161a),           // spoiler
  ]).translate(-N[0], -N[1], -N[2]);
  const upper = mergeGeometries([
    col(ellipsoid(0.085, 0.08, 0.085, 0, 0.0, 0), white),                         // shoulder armour
    col(tube([0, 0, 0], [0, -0.28, 0], 0.064, 0.054, 14), jacket),
    col(ellipsoid(0.055, 0.035, 0.055, 0, -0.29, 0.015), white),                   // elbow puck
  ]);
  const fore = mergeGeometries([
    col(tube([0, 0, 0], [0, -0.26, 0], 0.054, 0.043, 14), jacket),
    col(tube([0, -0.2, 0], [0, -0.27, 0], 0.05, 0.05, 14), 0x141414),              // gauntlet
    col(ellipsoid(0.048, 0.06, 0.045, 0, -0.32, -0.01), 0x141414),                 // glove
  ]);
  return { body, hips, legs, head, upper, fore };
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
    glass: hi ? new THREE.MeshPhysicalMaterial({ color: 0x3a4652, metalness: 0.1, roughness: 0.04, transparent: true, opacity: 0.55, clearcoat: 1 })
      : new THREE.MeshStandardMaterial({ color: 0x3a4652, roughness: 0.1, transparent: true, opacity: 0.6 }),
    lights: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false, color: new THREE.Color(2.2, 2.2, 2.2) }),
    weapon: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.35 }),
    rider: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.48, metalness: 0.08 }),
    helmet: hi ? new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.3, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.08 })
      : new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.25, metalness: 0.15 }),
    blob: new THREE.MeshBasicMaterial({ map: blobTexture(), transparent: true, depthWrite: false }),
  };
  for (const m of Object.values(mats)) if (m && m.isMaterial) m.userData.shared = true;
  return mats;
}

export function createBikeModel({ color, accent = 0xffffff, riderColor, helmetColor, quality = 'high', isCop = false, number = 7 }) {
  const g = sharedGeometries();
  const M = sharedMaterials(quality);
  const root = new THREE.Group();
  const lean = new THREE.Group();
  root.add(lean);

  const livery = liveryTexture(color, accent, number, isCop);
  const paint = quality !== 'low'
    ? new THREE.MeshPhysicalMaterial({ map: livery, metalness: 0.25, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.06 })
    : new THREE.MeshStandardMaterial({ map: livery, metalness: 0.3, roughness: 0.3 });
  const bike = new THREE.Group();
  const meshes = [
    new THREE.Mesh(g.body, paint), new THREE.Mesh(g.seat, M.seat), new THREE.Mesh(g.screen, M.glass),
    new THREE.Mesh(g.metal, M.metal), new THREE.Mesh(g.plastic, M.plastic), new THREE.Mesh(g.lights, M.lights),
  ];
  bike.add(...meshes);
  const rimCol = isCop ? 0x2a2c30 : new THREE.Color(accent).getHex() === 0xffffff ? 0x1a1a1c : accent;
  const front = new THREE.Group(), rear = new THREE.Group();
  front.add(new THREE.Mesh(g.tyreF, M.tyre), new THREE.Mesh(rimGeometry(rimCol), M.rim));
  rear.add(new THREE.Mesh(g.tyreR, M.tyre), new THREE.Mesh(rimGeometry(rimCol), M.rim));
  front.position.set(0, WHEEL_R, FRONT_Z);
  rear.position.set(0, WHEEL_R, REAR_Z);
  bike.add(front, rear);
  lean.add(bike);

  // nitro flame out of the silencer (additive, only visible while boosting)
  const flameDir = new THREE.Vector3(0.05, 0.52, 0.85).normalize();
  const flameQ = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), flameDir);
  const flame = new THREE.Group();
  for (const [rad, len, c] of [[0.065, 0.62, [0.35, 0.65, 3.2]], [0.035, 0.38, [2.6, 2.8, 3.4]]]) {
    const m = new THREE.Mesh(new THREE.ConeGeometry(rad, len, 12, 1, true).translate(0, len / 2, 0),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(...c), transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }));
    flame.add(m);
  }
  flame.quaternion.copy(flameQ);
  flame.position.set(0.19, 0.71, 0.91);
  flame.visible = false;
  bike.add(flame);

  let copLights = null;
  if (isCop) {
    copLights = [0x2050ff, 0xff2030].map((c, k) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(4), toneMapped: false }));
      m.position.set(k ? 0.11 : -0.11, 0.9, -0.96);
      bike.add(m);
      return m;
    });
  }

  // rider rig: rider (ground origin) > pelvis (hip pivot) > legs, chest > head, shoulders > elbows > hands
  const rg = riderGeometries(riderColor, helmetColor, isCop);
  const rider = new THREE.Group();
  const pelvis = new THREE.Group();
  pelvis.position.set(...HIP);
  rider.add(pelvis);
  pelvis.add(new THREE.Mesh(rg.hips, M.rider));
  const legs = {};
  for (const sx of [-1, 1]) {
    const lg = new THREE.Group();
    lg.position.set(sx * 0.13, 0, -0.01);
    lg.add(new THREE.Mesh(rg.legs[sx], M.rider));
    pelvis.add(lg);
    legs[sx] = lg;
  }
  const chest = new THREE.Group();
  pelvis.add(chest);
  chest.add(new THREE.Mesh(rg.body, M.rider));
  const head = new THREE.Group();
  head.position.set(NECK[0] - HIP[0], NECK[1] - HIP[1], NECK[2] - HIP[2]);
  head.add(new THREE.Mesh(rg.head, M.helmet));
  chest.add(head);
  const arms = {};
  for (const side of [-1, 1]) {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * SHOULDER[0] - HIP[0], SHOULDER[1] - HIP[1], SHOULDER[2] - HIP[2]);
    const upper = new THREE.Mesh(rg.upper, M.rider);
    const elbow = new THREE.Group();
    elbow.position.set(0, -0.3, 0);
    const fore = new THREE.Mesh(rg.fore, M.rider);
    elbow.add(fore);
    shoulder.add(upper, elbow);
    chest.add(shoulder);
    const hand = new THREE.Group();
    hand.position.set(0, -0.32, 0);
    elbow.add(hand);
    arms[side] = { shoulder, elbow, hand };
  }
  lean.add(rider);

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
  const blob = new THREE.Mesh(g.blob, M.blob);
  blob.position.y = 0.03;
  blob.renderOrder = 1;
  root.add(blob);

  root.traverse((o) => { if (o.isMesh && o !== blob && o.material !== M.lights) o.castShadow = true; });

  const state = { wheelRot: 0, t: 0, prevSpeed: 0, accel: 0, headYaw: 0, hang: 0, crash: null };
  const ridePose = (side, tuck = 0) => {
    const a = arms[side];
    a.shoulder.rotation.set(1.25 + tuck * 0.25, 0, side * 0.28);
    a.elbow.rotation.set(-1.0 - tuck * 0.35, 0, 0);
  };
  ridePose(-1); ridePose(1);
  const smooth = (cur, target, rate, dt) => cur + (target - cur) * Math.min(1, rate * dt);
  const MAX_LEAN = 0.75;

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
      for (const s of [-1, 1]) { ridePose(s); legs[s].rotation.set(Math.sin(k * Math.PI * 6 + s * 1.6) * 0.5 * (1 - e), 0, 0); }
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
    lean.rotation.x = 0;
    front.rotation.y = -r.lean * 0.15;   // steering follows the lean a little

    // ---- body language ----
    const L = Math.max(-1, Math.min(1, r.lean / MAX_LEAN));       // +1 = hard right
    state.hang = smooth(state.hang, L, 5, dt);
    const hang = state.hang, inside = Math.sign(hang) || 1, ah = Math.abs(hang);
    const speedF = Math.min(1, r.speed / 70);
    const braking = Math.max(0, Math.min(1, -state.accel / 14));
    const tuck = Math.max(0, speedF * 1.2 - 0.25) * (1 - braking) * (1 - ah * 0.6);
    // hang off: hips slide to the inside of the seat, upper body drops further into the turn
    rider.position.set(hang * 0.11, -ah * 0.025, 0);
    pelvis.rotation.set(0, -hang * 0.12, -hang * 0.16);
    const bob = Math.sin(state.t * (5 + speedF * 9)) * 0.006 * (0.3 + speedF);
    pelvis.position.set(HIP[0], HIP[1] + bob, HIP[2]);
    // tuck behind the screen at speed, sit up when braking
    let chestX = -tuck * 0.2 + braking * 0.16, chestY = 0, chestZ = -hang * 0.14;
    // inside knee out
    for (const s of [-1, 1]) {
      const out = s === inside ? ah : 0;
      legs[s].rotation.set(-out * 0.08, -s * out * 0.6, -s * out * 0.12);
    }
    // kick: pull the knee up, then stamp the boot out sideways
    if (r.kickT > 0 && r.kickSide) {
      const s = r.kickSide, p = 1 - r.kickT / 0.46;
      let lift, out;
      if (p < 0.35) { const w = Math.sin((p / 0.35) * Math.PI / 2); lift = w * 0.7; out = w * 0.35; }
      else if (p < 0.6) { const w = Math.sin(((p - 0.35) / 0.25) * Math.PI / 2); lift = 0.7 - w * 0.55; out = 0.35 + w * 1.05; }
      else { const w = (p - 0.6) / 0.4, e2 = w * w * (3 - 2 * w); lift = 0.15 * (1 - e2); out = 1.4 * (1 - e2); }
      legs[s].rotation.set(-lift, 0, s * out);
      chestZ += -s * out * 0.12;
    }

    // arms: riding pose, punch = wind up, strike, recover; the chest twists into the swing
    for (const side of [-1, 1]) {
      const a = arms[side];
      if (r.punchSide === side && r.punchT > 0) {
        const p = 1 - r.punchT / 0.38;
        const heavy = r.weapon === 'bat' || r.weapon === 'pipe' || r.weapon === 'crowbar';
        let lift, out, bend, twist;
        if (p < 0.3) {          // wind up: elbow high and back
          const w = Math.sin((p / 0.3) * Math.PI / 2);
          lift = 1.25 + w * (heavy ? 1.3 : 0.7); out = 0.28 + w * 0.5; bend = -1.0 - w * 0.9; twist = w * 0.3;
        } else if (p < 0.55) {  // strike: fast extension sideways
          const w = Math.sin(((p - 0.3) / 0.25) * Math.PI / 2);
          lift = (1.25 + (heavy ? 1.3 : 0.7)) * (1 - w) + 0.45 * w; out = 0.78 * (1 - w) + 1.55 * w; bend = -1.9 * (1 - w) - 0.05 * w; twist = 0.3 - w * 0.75;
        } else {                // recover to the bars
          const w = (p - 0.55) / 0.45, e2 = w * w * (3 - 2 * w);
          lift = 0.45 + e2 * 0.8; out = 1.55 - e2 * 1.27; bend = -0.05 - e2 * 0.95; twist = -0.45 * (1 - e2);
        }
        a.shoulder.rotation.set(lift, 0, side * out);
        a.elbow.rotation.set(bend, 0, 0);
        chestY += -side * twist * 0.5;
        chestZ += side * twist * 0.12;
      } else {
        ridePose(side, tuck);
        // outside arm stretches, inside arm folds while hanging off
        const s = side === inside ? -1 : 1;
        a.shoulder.rotation.z += side * s * ah * 0.12;
        a.elbow.rotation.x += -s * ah * 0.25;
      }
    }
    // hit: jerk and shake
    if (r.hitFlash > 0) { chestZ += Math.sin(r.hitFlash * 30) * 0.12; chestX += r.hitFlash * 0.25; }
    chest.rotation.set(chestX, chestY, chestZ);

    // head: watch the closest rival / the punch target, otherwise look into the turn
    let yaw = -hang * 0.45;
    if (r.punchT > 0 && r.punchSide) yaw = -r.punchSide * 0.9;
    else if (look != null) yaw = look;
    state.headYaw = smooth(state.headYaw, Math.max(-1.2, Math.min(1.2, yaw)), 7, dt);
    head.rotation.set(-tuck * 0.15 + braking * 0.1 - chestX * 0.6, state.headYaw - chestY, -chestZ * 0.5 + hang * 0.1, 'YXZ');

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

  function dispose() {
    rg.body.dispose(); rg.hips.dispose(); rg.head.dispose(); rg.legs[-1].dispose(); rg.legs[1].dispose();
    for (const s of [-1, 1]) arms[s].shoulder.traverse((o) => { if (o.isMesh && !o.geometry.userData.shared) o.geometry.dispose(); });
    paint.dispose();
    flame.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } });
    if (copLights) copLights.forEach((m) => { m.geometry.dispose(); m.material.dispose(); });
  }
  return { root, update, dispose, rider, bike };
}
