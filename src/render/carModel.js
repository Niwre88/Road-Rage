// Procedural traffic vehicles. Local: forward = -z. Origin on the ground at the vehicle centre.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

function col(geo, color) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  const c = new THREE.Color(color);
  const n = g.attributes.position.count;
  const a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  if (g.attributes.uv) g.deleteAttribute('uv');
  return g;
}
const T = (g, x, y, z) => { g.translate(x, y, z); return g; };
function side(points, width, bevel = 0.08) {
  const sh = new THREE.Shape();
  points.forEach(([u, v], i) => (i ? sh.lineTo(u, v) : sh.moveTo(u, v)));
  sh.closePath();
  const g = new THREE.ExtrudeGeometry(sh, { depth: width - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, curveSegments: 4 });
  g.rotateY(Math.PI / 2);
  g.translate(-(width - bevel * 2) / 2, 0, 0);
  return g;
}
function wheels(len, width, r = 0.34, axles = null) {
  const list = [];
  const zs = axles || [-len * 0.32, len * 0.32];
  for (const z of zs) for (const sx of [-1, 1]) {
    list.push(col(T(new THREE.CylinderGeometry(r, r, 0.24, 14).rotateZ(Math.PI / 2), sx * (width / 2 - 0.12), r, z), 0x141414));
    list.push(col(T(new THREE.CylinderGeometry(r * 0.6, r * 0.6, 0.25, 10).rotateZ(Math.PI / 2), sx * (width / 2 - 0.11), r, z), 0xa0a4aa));
  }
  return list;
}
function lamps(len, width, y, frontOnly = false) {
  const l = [];
  for (const sx of [-1, 1]) {
    l.push(col(T(new THREE.BoxGeometry(0.32, 0.14, 0.05), sx * (width / 2 - 0.3), y, -len / 2 - 0.02), 0xfff6da));
    if (!frontOnly) l.push(col(T(new THREE.BoxGeometry(0.3, 0.14, 0.05), sx * (width / 2 - 0.3), y, len / 2 + 0.02), 0xff1a10));
  }
  return mergeGeometries(l);
}

const cache = {};
function build(kind) {
  if (cache[kind]) return cache[kind];
  let body, misc, light;
  const glass = 0x1a2430;
  if (kind === 'car' || kind === 'hatch') {
    const L = kind === 'car' ? 4.4 : 3.9, W = kind === 'car' ? 1.85 : 1.75;
    const h = L / 2;
    const prof = kind === 'car'
      ? [[h, 0.35], [h, 0.82], [h * 0.55, 0.95], [h * 0.25, 1.38], [-h * 0.45, 1.4], [-h * 0.8, 1.0], [-h, 0.92], [-h, 0.35]]
      : [[h, 0.35], [h, 0.85], [h * 0.55, 0.98], [h * 0.2, 1.45], [-h * 0.85, 1.45], [-h, 1.1], [-h, 0.35]];
    body = side(prof, W);
    const glassProf = kind === 'car'
      ? [[h * 0.5, 0.98], [h * 0.24, 1.33], [-h * 0.43, 1.35], [-h * 0.75, 1.02]]
      : [[h * 0.5, 1.0], [h * 0.19, 1.4], [-h * 0.82, 1.4], [-h * 0.95, 1.1]];
    misc = mergeGeometries([col(side(glassProf, W + 0.04, 0.02), glass), ...wheels(L, W), col(T(new THREE.BoxGeometry(W + 0.02, 0.18, 0.12), 0, 0.42, -h - 0.05), 0x222222), col(T(new THREE.BoxGeometry(W + 0.02, 0.18, 0.12), 0, 0.42, h + 0.05), 0x222222)]);
    light = lamps(L, W, 0.72);
  } else if (kind === 'van') {
    const L = 5.2, W = 2.0, h = L / 2;
    body = side([[h, 0.38], [h, 1.05], [h * 0.72, 1.85], [h * 0.55, 2.2], [-h, 2.2], [-h, 0.38]], W);
    misc = mergeGeometries([col(side([[h * 0.95, 1.12], [h * 0.72, 1.8], [h * 0.45, 1.8], [h * 0.45, 1.12]], W + 0.04, 0.02), glass), ...wheels(L, W, 0.36)]);
    light = lamps(L, W, 0.8);
  } else if (kind === 'pickup') {
    const L = 5.4, W = 2.0, h = L / 2;
    body = mergeGeometries([side([[h, 0.4], [h, 1.05], [h * 0.6, 1.15], [h * 0.35, 1.8], [-h * 0.15, 1.8], [-h * 0.15, 1.1], [-h, 1.1], [-h, 0.4]], W).toNonIndexed()]);
    misc = mergeGeometries([col(side([[h * 0.56, 1.18], [h * 0.34, 1.72], [-h * 0.1, 1.72], [-h * 0.1, 1.18]], W + 0.04, 0.02), glass), ...wheels(L, W, 0.4), col(T(new THREE.BoxGeometry(W - 0.2, 0.05, h * 0.8), 0, 1.0, h * 0.5), 0x2a2a2a)]);
    light = lamps(L, W, 0.85);
  } else {
    // truck: cab + box trailer
    const L = 9.5, W = 2.5, h = L / 2;
    const cab = side([[h, 0.6], [h, 2.7], [h - 0.3, 3.0], [h - 2.2, 3.0], [h - 2.2, 0.6]], W);
    body = cab;
    misc = mergeGeometries([
      col(T(new THREE.BoxGeometry(W, 2.9, L - 2.5), 0, 2.15, 1.2), 0xe9e9e4),
      col(T(new THREE.BoxGeometry(W + 0.02, 0.9, 0.08), 0, 2.2, -h - 0.04), glass),
      col(T(new THREE.BoxGeometry(W - 0.1, 0.25, L), 0, 0.55, 0), 0x2a2a2a),
      ...wheels(L, W, 0.5, [-h + 1.2, h - 2.6, h - 1.3]),
    ]);
    light = lamps(L, W, 0.95);
  }
  if (body.index) body = body.toNonIndexed();
  body.computeVertexNormals();
  [body, misc, light].forEach((geo) => { geo.userData.shared = true; });
  return (cache[kind] = { body, misc, light });
}

const paintCache = new Map();
export function createCarModel(kind, color) {
  const g = build(kind);
  const root = new THREE.Group();
  if (!paintCache.has(color)) paintCache.set(color, new THREE.MeshStandardMaterial({ color, metalness: 0.45, roughness: 0.3 }));
  const bodyM = new THREE.Mesh(g.body, paintCache.get(color));
  const miscM = new THREE.Mesh(g.misc, sharedMisc());
  const lightM = new THREE.Mesh(g.light, sharedGlow());
  bodyM.castShadow = miscM.castShadow = true;
  root.add(bodyM, miscM, lightM);
  return root;
}
let miscMat = null, glowMat = null;
const sharedMisc = () => (miscMat ||= new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.4, roughness: 0.35 }));
const sharedGlow = () => (glowMat ||= new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }));
