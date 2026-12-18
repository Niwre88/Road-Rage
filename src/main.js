import { detectDevice } from './core/device.js';
import { TRACKS, BIKES } from './core/data.js';
import { Race } from './game/race.js';
import { aiInput, makeBrain } from './game/ai.js';
import { createRenderer } from './render/renderer.js';

// Temporary dev harness: ?track=0..4&t=seconds&view=chase|cockpit
const q = new URLSearchParams(location.search);
const device = detectDevice();
if (q.get('quality')) device.quality = q.get('quality');
const canvas = document.createElement('canvas');
canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;display:block';
document.body.style.margin = '0';
document.body.appendChild(canvas);
const gfx = createRenderer(canvas, device);
const race = new Race(TRACKS[+(q.get('track') || 0)], { level: +(q.get('level') || 2), bike: BIKES[2], seed: 5 });
race.player.ai = makeBrain({ skill: 0.9, aggression: 0.8 }, race.rng);
gfx.setRace(race);
const view = q.get('view') || 'chase';
const pre = +(q.get('t') || 0);
for (let t = 0; t < pre; t += 1 / 30) race.step(1 / 30, race.countdown > 0 ? { throttle: 0, brake: 0, steer: 0, punch: 0 } : aiInput(race.player, race, 1 / 30));
let last = performance.now();
window.__frames = 0;
function loop(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (!q.get('freeze')) race.step(dt, race.countdown > 0 ? { throttle: 0, brake: 0, steer: 0, punch: 0 } : aiInput(race.player, race, dt));
  race.drainEvents();
  gfx.sync(race, dt, view);
  if (q.get('orbit')) {
    const a = +q.get('orbit');
    const b = gfx.camera; const pr = race.player;
    const w = race.track.toWorld(pr.s, pr.x, {}); const y = race.track.sample(pr.s).y;
    const hd = race.track.sample(pr.s).heading;
    const ang = -hd + a;
    b.position.set(w.x + Math.sin(ang) * 3.2, y + 1.3, w.z + Math.cos(ang) * 3.2);
    b.up.set(0, 1, 0); b.lookAt(w.x, y + 0.8, w.z);
  }
  gfx.render(dt);
  window.__frames++;
  requestAnimationFrame(loop);
}
window.addEventListener('resize', () => gfx.resize());
requestAnimationFrame(loop);
