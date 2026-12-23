// Shared material for all plain parts of the Blender models: every part points at one cell of a small colour table
// (tools/blender/common.py), the vertex colour carries the baked shade. One material = one draw call.
import * as THREE from 'three';
import TABLE from './palette.json';

const NAMES = Object.keys(TABLE), SIZE = 64;
let surface = null;
const cache = new Map();

// over: { cell: colour } replaces single colours, e.g. the rims
export function paletteMaterial(over = {}) {
  const key = Object.entries(over).map(([k, v]) => k + v).join('|');
  if (cache.has(key)) return cache.get(key);
  if (!surface) {
    const d = new Uint8Array(SIZE * 4);
    NAMES.forEach((n, i) => { d[i * 4 + 1] = TABLE[n][1] * 255; d[i * 4 + 2] = TABLE[n][2] * 255; d[i * 4 + 3] = 255; });
    surface = new THREE.DataTexture(d, SIZE, 1); surface.needsUpdate = true; surface.userData.shared = true;
  }
  const d = new Uint8Array(SIZE * 4);
  NAMES.forEach((n, i) => { const c = over[n] ?? TABLE[n][0]; d.set([(c >> 16) & 255, (c >> 8) & 255, c & 255, 255], i * 4); });
  const map = new THREE.DataTexture(d, SIZE, 1);
  map.colorSpace = THREE.SRGBColorSpace; map.needsUpdate = true; map.userData.shared = true;
  const m = new THREE.MeshStandardMaterial({ map, roughnessMap: surface, metalnessMap: surface, roughness: 1, metalness: 1, vertexColors: true });
  m.userData.shared = true;
  cache.set(key, m);
  return m;
}
