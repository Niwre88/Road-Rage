// Procedural sport bike + rider. Local axes: forward = -z, up = +y, right = +x. Origin = ground under the bike centre.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { CRASH_TIME } from '../game/combat.js';

const WHEEL_R = 0.31;

function col(geo, color) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  const c = new THREE.Color(color);
  const n = g.attributes.position.count;
  const a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  if (g.attributes.uv) g.deleteAttribute('uv');
  if (g.attributes.uv1) g.deleteAttribute('uv1');
  return g;
}
const T = (g, x, y, z) => { g.translate(x, y, z); return g; };
// cylinder from point a to point b
function limb(a, b, r1, r2 = r1, seg = 8) {
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
  const len = va.distanceTo(vb);
  const g = new THREE.CylinderGeometry(r2, r1, len, seg, 1);
  g.translate(0, len / 2, 0);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), vb.clone().sub(va).normalize());
  g.applyQuaternion(q);
  g.translate(va.x, va.y, va.z);
  return g;
}
function profile(points, depth, bevel = 0.05) {
  const sh = new THREE.Shape();
  points.forEach(([u, v], i) => (i ? sh.lineTo(u, v) : sh.moveTo(u, v)));
  sh.closePath();
  const g = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 3, curveSegments: 6 });
  g.rotateY(Math.PI / 2);
  g.translate(-depth / 2, 0, 0);
  return g;
}

// ---- shared geometries (built once) ----
let shared = null;
function sharedGeometries() {
  if (shared) return shared;
  // fairing / tank / tail: profile u = forward (-z), v = up
  const fairing = mergeGeometries([
    profile([[1.0, 0.7], [0.94, 0.84], [0.74, 0.93], [0.48, 0.99], [0.22, 1.01], [0.02, 0.95], [-0.12, 0.8], [-0.1, 0.5], [0.12, 0.36], [0.58, 0.38], [0.9, 0.52]], 0.24, 0.075),
    profile([[0.0, 0.93], [-0.45, 0.97], [-0.84, 1.1], [-0.92, 1.08], [-0.8, 0.98], [-0.45, 0.86], [-0.1, 0.82]], 0.12, 0.05),
  ].map((g) => g.toNonIndexed()));
  fairing.computeVertexNormals();

  const misc = mergeGeometries([
    col(T(new THREE.BoxGeometry(0.24, 0.07, 0.5), 0, 0.95, 0.24), 0x151515),                   // seat
    col(T(new THREE.BoxGeometry(0.28, 0.32, 0.5), 0, 0.5, -0.05), 0x3a3a40),                   // engine
    col(limb([0, 0.42, 0.3], [0, WHEEL_R, 0.72], 0.05, 0.05), 0x2a2a2e),                        // swing arm
    col(limb([0.1, WHEEL_R, -0.7], [0.1, 0.98, -0.52], 0.035), 0xd4af37),                       // fork L
    col(limb([-0.1, WHEEL_R, -0.7], [-0.1, 0.98, -0.52], 0.035), 0xd4af37),                     // fork R
    col(limb([-0.32, 0.98, -0.5], [0.32, 0.98, -0.5], 0.02), 0x222222),                         // handle bar
    col(limb([0.12, 0.34, 0.05], [0.15, 0.52, 0.5], 0.035, 0.035), 0x9aa0a8),                    // exhaust pipe
    col(limb([0.15, 0.5, 0.45], [0.16, 0.68, 0.8], 0.055, 0.06), 0xc8ccd2),                     // silencer
    col(limb([0.16, 0.68, 0.8], [0.162, 0.69, 0.82], 0.045, 0.045), 0x111111),
    col(T(new THREE.BoxGeometry(0.02, 0.22, 0.22), 0.11, WHEEL_R, -0.7), 0x9aa0a8),            // brake disc
    col(T(new THREE.BoxGeometry(0.16, 0.12, 0.04), 0, 0.84, 0.88), 0x222222),                   // plate holder
    col(T(new THREE.BoxGeometry(0.16, 0.025, 0.28), 0, 0.62, -0.72), 0x222222),                 // mudguard
  ]);
  const lights = mergeGeometries([
    col(T(new THREE.SphereGeometry(0.07, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(-Math.PI / 2), 0.07, 0.76, -0.97), 0xfff8e0),
    col(T(new THREE.SphereGeometry(0.07, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(-Math.PI / 2), -0.07, 0.76, -0.97), 0xfff8e0),
    col(T(new THREE.BoxGeometry(0.16, 0.04, 0.03), 0, 0.99, 0.92), 0xff2010),
  ]);
  const screen = new THREE.SphereGeometry(0.42, 12, 6, Math.PI * 0.72, Math.PI * 0.56, Math.PI * 0.18, Math.PI * 0.2);
  screen.scale(0.55, 1, 1);
  screen.translate(0, 0.73, -0.4);

  const wheel = mergeGeometries([
    col(new THREE.TorusGeometry(WHEEL_R - 0.06, 0.065, 10, 28).rotateY(Math.PI / 2), 0x18181a),
    col(new THREE.CylinderGeometry(WHEEL_R - 0.1, WHEEL_R - 0.1, 0.05, 20).rotateZ(Math.PI / 2), 0x2d2f33),
    ...[0, 1, 2, 3, 4].map((k) => col(new THREE.BoxGeometry(0.03, 0.04, (WHEEL_R - 0.1) * 2).rotateX((k / 5) * Math.PI), 0xb9bec6)),
    col(new THREE.CylinderGeometry(0.05, 0.05, 0.14, 10).rotateZ(Math.PI / 2), 0x9aa0a8),
  ]);
  // shadow blob for cheap contact darkening
  const blob = new THREE.CircleGeometry(0.75, 20).rotateX(-Math.PI / 2).scale(0.55, 1, 1.35);

  shared = { fairing, misc, lights, screen, wheel, blob };
  Object.values(shared).forEach((geo) => { geo.userData.shared = true; });
  return shared;
}

let blobTex = null;
function blobTexture() {
  if (blobTex) return blobTex;
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 32);
  g.addColorStop(0, 'rgba(0,0,0,0.55)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 64);
  blobTex = new THREE.CanvasTexture(c);
  return blobTex;
}

function riderGeometries(jacket, helmet, isCop) {
  const pants = isCop ? 0x1b2440 : 0x22252b;
  const boots = 0x111111;
  const skinless = 0x1a1a1a;
  const body = mergeGeometries([
    col(limb([0, 0.99, 0.24], [0, 1.3, -0.18], 0.16, 0.19, 10), jacket),                      // torso
    col(T(new THREE.SphereGeometry(0.18, 10, 8).scale(1.15, 0.8, 1), 0, 1.3, -0.18), jacket),   // shoulders
    col(T(new THREE.SphereGeometry(0.17, 10, 8), 0, 1.0, 0.26), pants),                      // hips
    col(limb([0.14, 0.98, 0.24], [0.2, 0.84, -0.22], 0.085, 0.075), pants),                  // thighs
    col(limb([-0.14, 0.98, 0.24], [-0.2, 0.84, -0.22], 0.085, 0.075), pants),
    col(limb([0.2, 0.84, -0.22], [0.19, 0.48, 0.12], 0.07, 0.06), pants),                    // shins
    col(limb([-0.2, 0.84, -0.22], [-0.19, 0.48, 0.12], 0.07, 0.06), pants),
    col(T(new THREE.BoxGeometry(0.1, 0.1, 0.24), 0.19, 0.45, 0.06), boots),
    col(T(new THREE.BoxGeometry(0.1, 0.1, 0.24), -0.19, 0.45, 0.06), boots),
    col(limb([0, 1.34, -0.24], [0, 1.42, -0.3], 0.06), skinless),                              // neck
  ]);
  const head = mergeGeometries([
    col(T(new THREE.SphereGeometry(0.165, 14, 10), 0, 1.47, -0.36), helmet),
    col(T(new THREE.SphereGeometry(0.168, 14, 8, Math.PI * 0.6, Math.PI * 0.8, Math.PI * 0.32, Math.PI * 0.26), 0, 1.47, -0.36), 0x111418),
    col(T(new THREE.BoxGeometry(0.03, 0.05, 0.3), 0, 1.63, -0.34), isCop ? 0xffffff : 0xf0f0f0),
  ]);
  const upper = mergeGeometries([col(limb([0, 0, 0], [0, -0.3, 0], 0.065, 0.055), jacket), col(new THREE.SphereGeometry(0.07, 8, 6), jacket)]);
  const fore = mergeGeometries([col(limb([0, 0, 0], [0, -0.3, 0], 0.055, 0.045), jacket), col(T(new THREE.SphereGeometry(0.055, 8, 6), 0, -0.32, 0), 0x111111)]);
  return { body, head, upper, fore };
}

const WEAPONS = {
  club: () => col(limb([0, 0, 0], [0, -0.75, 0], 0.03, 0.05, 8), 0x7a4b25),
  chain: () => mergeGeometries(Array.from({ length: 9 }, (_, k) => col(T(new THREE.TorusGeometry(0.035, 0.012, 4, 8).rotateY((k % 2) * Math.PI / 2), 0, -k * 0.075, 0), 0xb0b4ba))),
  baton: () => col(limb([0, 0, 0], [0, -0.6, 0], 0.025, 0.025, 8), 0x111111),
};

export function createBikeModel({ color, accent = 0xffffff, riderColor, helmetColor, quality = 'high', isCop = false }) {
  const g = sharedGeometries();
  const root = new THREE.Group();
  const lean = new THREE.Group();
  root.add(lean);

  const paint = quality === 'high'
    ? new THREE.MeshPhysicalMaterial({ color, metalness: 0.35, roughness: 0.28, clearcoat: 0.8, clearcoatRoughness: 0.12 })
    : new THREE.MeshStandardMaterial({ color, metalness: 0.35, roughness: 0.3 });
  const miscMat = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.55, roughness: 0.42 });
  const glow = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
  const screenMat = new THREE.MeshStandardMaterial({ color: 0x222a35, transparent: true, opacity: 0.55, roughness: 0.05, metalness: 0.5, side: THREE.DoubleSide });
  const fairing = new THREE.Mesh(g.fairing, paint);
  const misc = new THREE.Mesh(g.misc, miscMat);
  const lights = new THREE.Mesh(g.lights, glow);
  const screen = new THREE.Mesh(g.screen, screenMat);
  // accent stripe
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.33, 0.05, 0.9), new THREE.MeshStandardMaterial({ color: accent, roughness: 0.35 }));
  stripe.position.set(0, 0.72, -0.35);
  stripe.rotation.x = -0.32;
  const wheelMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.3 });
  const front = new THREE.Mesh(g.wheel, wheelMat); front.position.set(0, WHEEL_R, -0.7);
  const rear = new THREE.Mesh(g.wheel, wheelMat); rear.position.set(0, WHEEL_R, 0.72); rear.scale.set(1.25, 1.05, 1.05);
  const bike = new THREE.Group();
  bike.add(fairing, misc, lights, screen, stripe, front, rear);
  lean.add(bike);

  let copLights = null;
  if (isCop) {
    copLights = [0x2050ff, 0xff2030].map((c, k) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.06), new THREE.MeshBasicMaterial({ color: c, toneMapped: false }));
      m.position.set(k ? 0.12 : -0.12, 1.12, 0.78);
      bike.add(m);
      return m;
    });
  }

  // rider
  const rg = riderGeometries(riderColor, helmetColor, isCop);
  const riderMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.65, metalness: 0.05 });
  const helmetMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.25, metalness: 0.2 });
  const rider = new THREE.Group();
  const body = new THREE.Mesh(rg.body, riderMat);
  const head = new THREE.Mesh(rg.head, helmetMat);
  rider.add(body, head);
  const arms = {};
  for (const side of [-1, 1]) {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.2, 1.3, -0.18);
    const upper = new THREE.Mesh(rg.upper, riderMat);
    const elbow = new THREE.Group();
    elbow.position.set(0, -0.3, 0);
    const fore = new THREE.Mesh(rg.fore, riderMat);
    elbow.add(fore);
    shoulder.add(upper, elbow);
    rider.add(shoulder);
    const hand = new THREE.Group();
    hand.position.set(0, -0.32, 0);
    elbow.add(hand);
    arms[side] = { shoulder, elbow, hand };
  }
  lean.add(rider);

  // weapons (one per hand, shown when needed)
  const weaponMeshes = {};
  const wmat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.3 });
  for (const kind of Object.keys(WEAPONS)) {
    weaponMeshes[kind] = {};
    for (const side of [-1, 1]) {
      const m = new THREE.Mesh(WEAPONS[kind](), wmat);
      m.rotation.x = 0.4;
      m.visible = false;
      arms[side].hand.add(m);
      weaponMeshes[kind][side] = m;
    }
  }

  // contact shadow
  const blob = new THREE.Mesh(g.blob, new THREE.MeshBasicMaterial({ map: blobTexture(), transparent: true, depthWrite: false }));
  blob.position.y = 0.03;
  blob.renderOrder = 1;
  root.add(blob);

  root.traverse((o) => { if (o.isMesh && o !== blob) { o.castShadow = true; } });

  const state = { wheelRot: 0, t: 0 };
  // Pose arms for a riding crouch, hands on the bars.
  const ridePose = (side) => {
    const a = arms[side];
    a.shoulder.rotation.set(1.25, 0, side * 0.28);
    a.elbow.rotation.set(-1.0, 0, 0);
  };
  ridePose(-1); ridePose(1);

  function update(r, dt, { cockpit = false } = {}) {
    state.t += dt;
    // wheels
    state.wheelRot -= (r.speed * dt) / WHEEL_R;
    front.rotation.x = rear.rotation.x = state.wheelRot;
    // lean (roll) – positive lean = turning right → roll right (negative z rotation)
    const wob = r.wobble ? Math.sin(state.t * 30) * 0.03 * r.wobble : 0;
    lean.rotation.z = -r.lean + wob;
    lean.rotation.x = 0;
    root.rotation.order = 'YXZ';

    // arms: punching
    for (const side of [-1, 1]) {
      const a = arms[side];
      if (r.punchSide === side && r.punchT > 0) {
        const p = 1 - r.punchT / 0.38; // 0..1
        const ext = p < 0.3 ? p / 0.3 : 1 - (p - 0.3) / 0.7;
        const e = Math.sin(Math.min(1, ext) * Math.PI / 2);
        a.shoulder.rotation.set(1.25 - e * 1.0, 0, side * (0.28 + e * 1.2));
        a.elbow.rotation.set(-1.0 + e * 1.0, 0, 0);
      } else ridePose(side);
      const kind = r.weapon || (r.isCop ? 'baton' : null);
      for (const k of Object.keys(weaponMeshes)) {
        const holdSide = r.punchSide || 1;
        weaponMeshes[k][side].visible = k === kind && side === holdSide;
      }
    }
    // hit reaction
    rider.rotation.z = r.hitFlash > 0 ? Math.sin(r.hitFlash * 30) * 0.12 : 0;

    // crash animation
    if (r.state === 'crash') {
      const t = r.crashT;
      const side = r.crashSide || 1;
      lean.rotation.z = -side * Math.min(1.45, t * 4.5);
      lean.position.y = 0;
      if (t < CRASH_TIME - 0.7) {
        const fly = Math.min(t, 1.1);
        rider.position.set(side * fly * 1.6, Math.max(0, Math.sin(Math.min(t / 0.9, 1) * Math.PI) * 1.3) - Math.min(t, 0.9) * 0.6, -fly * Math.min(14, (r.crashSpeed || 10) * 0.35));
        rider.rotation.set(-Math.min(t, 1.1) * 7, 0, side * Math.min(t, 1.1) * 3);
      } else {
        const k = (t - (CRASH_TIME - 0.7)) / 0.7;
        const fly = 1.1;
        const sx = side * fly * 1.6, sz = -fly * Math.min(14, (r.crashSpeed || 10) * 0.35);
        rider.position.set(sx * (1 - k), Math.abs(Math.sin(k * Math.PI * 3)) * 0.15, sz * (1 - k));
        rider.rotation.set(0, Math.PI * (1 - k) * 0, 0);
        lean.rotation.z = -side * 1.45 * (1 - k);
      }
    } else {
      rider.position.set(0, 0, 0);
      rider.rotation.x = 0; rider.rotation.y = 0;
    }
    rider.visible = !cockpit;
    if (copLights) {
      const on = Math.floor(state.t * 6) % 2;
      copLights[0].visible = on === 0; copLights[1].visible = on === 1;
    }
  }

  function dispose() {
    root.traverse((o) => { if (o.isMesh) { if (o.geometry !== g.fairing && o.geometry !== g.misc && o.geometry !== g.lights && o.geometry !== g.screen && o.geometry !== g.wheel && o.geometry !== g.blob) o.geometry.dispose(); (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose()); } });
  }
  return { root, update, dispose, rider, bike };
}
