// 3D models built with Blender (tools/blender) and loaded once at start-up. Every model has a fallback that is
// generated in code, so the game also runs if a file is missing or still loading.
import { NoColorSpace } from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

const FILES = ['rider', 'bike-sport', 'bike-naked', 'bike-super', 'cars', 'nature', 'gebaeude'];
// textures that hold masks instead of colours
const MASKS = new Set(['rider', 'helmet', 'lack']);
const store = new Map();
let pending = null;

// Resolves when everything is loaded; never rejects (missing models just keep their fallback).
export function loadModels(renderer = null, base = './models/') {
  if (pending) return pending;
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  pending = Promise.all(FILES.map(async (name) => {
    try {
      const gltf = await loader.loadAsync(base + name + '.glb');
      const parts = {};
      gltf.scene.updateMatrixWorld(true);
      gltf.scene.traverse((o) => {
        if (!o.isMesh) return;
        o.geometry.userData.shared = true; o.geometry.name = o.name;
        for (const m of [].concat(o.material)) {
          m.userData.shared = true;
          if ((MASKS.has(m.name) || m.name.endsWith('_lack')) && m.map) m.map.colorSpace = NoColorSpace;
          if (m.name === 'laub' && m.emissiveMap) m.emissiveMap.colorSpace = NoColorSpace;   // holds the transparency of the leaves
          for (const k in m) if (m[k] && m[k].isTexture) { m[k].userData.shared = true; m[k].anisotropy = 4; if (renderer) renderer.initTexture(m[k]); }
        }
        parts[o.name] = o;
      });
      store.set(name, { scene: gltf.scene, parts });
    } catch (e) { console.warn('Modell fehlt:', name, e.message); }
  }));
  return pending;
}
export const getModel = (name) => store.get(name) || null;
