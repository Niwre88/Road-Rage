// The rider modelled in Blender (tools/blender/rider.py): one skinned mesh that follows the groups of the rider rig
// in bikeModel.js. Colours come from a mask texture (red = suit, green = contrast, blue = shade), so all riders
// share the same geometry and textures.
import * as THREE from 'three';
import { getModel } from './assets.js';
import POSE from './riderPose.json';

const inverses = new Map();
function boneInverse(name) {
  if (!inverses.has(name)) inverses.set(name, new THREE.Matrix4().fromArray(POSE[name]).invert());
  return inverses.get(name);
}

// Turns the mask texture of a model into real colours.
export function maskMaterial(src, { main, contrast, dark = 0x17181b, roughness = 0.5, darkRoughness = roughness, contrastRoughness = roughness, clearcoat = 0, metalness = 0, quality = 'high' }) {
  const hi = quality !== 'low';
  const m = clearcoat && hi ? new THREE.MeshPhysicalMaterial({ clearcoat, clearcoatRoughness: 0.06 }) : new THREE.MeshStandardMaterial();
  m.map = src.map;
  if (hi && src.normalMap) m.normalMap = src.normalMap;
  m.roughness = roughness; m.metalness = metalness;
  const u = { uMain: { value: new THREE.Color(main) }, uCon: { value: new THREE.Color(contrast) }, uDark: { value: new THREE.Color(dark) }, uDarkR: { value: darkRoughness }, uConR: { value: contrastRoughness } };
  m.userData.colors = u;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec3 uMain, uCon, uDark; uniform float uDarkR, uConR; float maskDark, maskCon;')
      .replace('#include <map_fragment>', 'vec3 mk = texture2D(map, vMapUv).rgb; maskCon = mk.g; maskDark = clamp(1.0 - mk.r - mk.g, 0.0, 1.0); diffuseColor.rgb = (mk.r * uMain + mk.g * uCon + maskDark * uDark) * mk.b;')
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(mix(roughness, uDarkR, maskDark), uConR, maskCon);');
  };
  m.customProgramCacheKey = () => 'mask';
  m.vertexColors = false;
  return m;
}

const lum = (c) => { const k = new THREE.Color(c); return 0.3 * k.r + 0.59 * k.g + 0.11 * k.b; };

// rig: the groups of the rider; returns null while the model is not loaded
export function createRiderModel({ rider, rig, riderColor, helmetColor, accent = 0xffffff, quality, isCop, bibMaterial, visorMaterial }) {
  const model = getModel('rider');
  if (!model || !model.parts.rider) return null;
  const P = model.parts, meshes = [];
  const group = { pelvis: rig.pelvis, chest: rig.chest, head: rig.head };
  for (const [s, k] of [[-1, 'L'], [1, 'R']]) Object.assign(group, { ['leg' + k]: rig.legs[s], ['knee' + k]: rig.knees[s], ['ankle' + k]: rig.ankles[s], ['arm' + k]: rig.arms[s].shoulder, ['elbow' + k]: rig.arms[s].elbow });
  const names = P.rider.skeleton.bones.map((b) => b.name);
  const skeleton = new THREE.Skeleton(names.map((n) => group[n]), names.map(boneInverse));
  const contrast = isCop ? 0xf0f0f0 : lum(riderColor) > 0.55 ? 0x24262b : new THREE.Color(accent).getHex() === new THREE.Color(riderColor).getHex() ? 0xf0f0f0 : 0xf0f0ee;
  const suit = maskMaterial(P.rider.material, { main: riderColor, contrast, roughness: 0.46, darkRoughness: 0.55, quality });
  const lid = maskMaterial(P.helmet.material, { main: helmetColor, contrast: isCop ? 0x1d3c8f : lum(riderColor) > 0.8 && lum(helmetColor) > 0.6 ? 0x24262b : riderColor, roughness: 0.28, clearcoat: 1, quality });
  const sphere = new THREE.Sphere(new THREE.Vector3(0, 0.95, 0), 1.5);
  const skin = (geo, mat) => {
    const m = new THREE.SkinnedMesh(geo, mat);
    m.bind(skeleton, new THREE.Matrix4());
    m.boundingSphere = sphere;
    rider.add(m); meshes.push(m);
    return m;
  };
  const near = [skin(P.rider.geometry, suit)], far = [skin(P.riderFar.geometry, suit)];
  const onHead = (geo, mat, list) => { const m = new THREE.Mesh(geo, mat); rig.head.add(m); list.push(m); return m; };
  onHead(P.helmet.geometry, lid, near); onHead(P.helmetFar.geometry, lid, far);
  onHead(P.visor.geometry, visorMaterial, []);
  if (bibMaterial) {
    // the patch was modelled in the riding pose: bring it into the space of the chest
    const b = new THREE.Mesh(P.bib.geometry, bibMaterial);
    b.applyMatrix4(boneInverse('chest'));
    rig.chest.add(b); near.push(b);
  }
  let isFar = null;
  const setFar = (v) => { if (v === isFar) return; isFar = v; for (const m of near) m.visible = !v; for (const m of far) m.visible = v; };
  setFar(false);
  return { setFar, dispose() { suit.dispose(); lid.dispose(); skeleton.dispose(); } };
}
