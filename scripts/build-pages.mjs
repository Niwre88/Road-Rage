// Builds the production bundle (Vite, three.js included) into docs/ for GitHub Pages ("deploy from branch", folder /docs).
// Keeps everything else in docs/ (design notes), replaces only the previous build output.
import { cpSync, existsSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const docs = join(root, 'docs');

execSync('npx vite build', { cwd: root, stdio: 'inherit' });

// remove the previous build (everything that vite produces at the top level)
for (const name of ['index.html', 'assets', 'models', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png', 'sw.js', '.nojekyll']) {
  rmSync(join(docs, name), { recursive: true, force: true });
}
for (const name of readdirSync(dist)) cpSync(join(dist, name), join(docs, name), { recursive: true });
// no Jekyll processing: serve files as they are
writeFileSync(join(docs, '.nojekyll'), '');
if (!existsSync(join(docs, 'index.html'))) throw new Error('build failed: docs/index.html missing');
console.log('docs/ updated for GitHub Pages');
