// Shrinks the exported models: node tools/blender/pack.mjs <input folder> [name ...]  ->  public/models/
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTMeshoptCompression } from '@gltf-transform/extensions';
import { dedup, prune, quantize, reorder, weld } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer';
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const [dir, ...names] = process.argv.slice(2);
await MeshoptEncoder.ready; await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });
const out = new URL('../../public/models/', import.meta.url).pathname;
for (const f of readdirSync(dir).filter((x) => x.endsWith('.glb') && (!names.length || names.includes(x.slice(0, -4))))) {
  const doc = await io.read(join(dir, f));
  // positions stay plain metres (the game relies on that), only rounded to 1/8 mm so that they compress well
  for (const m of doc.getRoot().listMeshes()) for (const p of m.listPrimitives()) {
    const a = p.getAttribute('POSITION'), v = a.getArray().slice();
    for (let i = 0; i < v.length; i++) v[i] = Math.round(v[i] * 8192) / 8192;
    a.setArray(v);
  }
  await doc.transform(dedup(), weld(), quantize({ pattern: /^(NORMAL|TEXCOORD_\d|COLOR_\d|WEIGHTS_\d)$/, quantizeNormal: 8, quantizeTexcoord: 14, quantizeColor: 8, quantizeWeight: 8 }), reorder({ encoder: MeshoptEncoder, target: 'size' }), prune({ keepAttributes: true, keepLeaves: true }));
  doc.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE });
  await io.write(join(out, f), doc);
  console.log(f, Math.round(statSync(join(dir, f)).size / 1024), 'KB ->', Math.round(statSync(join(out, f)).size / 1024), 'KB');
}
