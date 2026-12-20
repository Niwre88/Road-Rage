// Builds an unbundled static site in site/: our own ES modules + an import map for three.js and PeerJS.
// Default: three.js from the jsDelivr CDN (for hosts that only allow CDN libraries).
// --local: copies three.js from node_modules into site/vendor (for offline testing).
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'site');
const local = process.argv.includes('--local');
const version = JSON.parse(readFileSync(join(root, 'node_modules/three/package.json'), 'utf8')).version;

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(join(root, 'src'), join(out, 'src'), { recursive: true });
cpSync(join(root, 'public'), out, { recursive: true });

let base = `https://cdn.jsdelivr.net/npm/three@${version}/`;
if (local) {
  cpSync(join(root, 'node_modules/three/build'), join(out, 'vendor/three/build'), { recursive: true });
  for (const dir of ['utils', 'postprocessing', 'shaders', 'geometries']) cpSync(join(root, 'node_modules/three/examples/jsm', dir), join(out, 'vendor/three/examples/jsm', dir), { recursive: true });
  base = './vendor/three/';
}
// PeerJS (online races) always comes from the CDN: online play needs the network anyway.
const peerVersion = JSON.parse(readFileSync(join(root, 'node_modules/peerjs/package.json'), 'utf8')).version;
const importMap = `<script type="importmap">{"imports":{"three":"${base}build/three.module.js","three/examples/jsm/":"${base}examples/jsm/","peerjs":"https://cdn.jsdelivr.net/npm/peerjs@${peerVersion}/+esm"}}</script>`;
let html = readFileSync(join(root, 'index.html'), 'utf8');
html = html.replace('<script type="module"', importMap + '\n<script type="module"');
writeFileSync(join(out, 'index.html'), html);
console.log(`site/ built (three ${version} from ${local ? 'local vendor' : 'CDN'})`);
