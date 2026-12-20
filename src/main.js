// Road Rage – game flow: menus, demo race in the background, races, results.
import { detectDevice } from './core/device.js';
import { TRACKS, bikeById, trackById } from './core/data.js';
import { Race } from './game/race.js';
import { aiInput, makeBrain } from './game/ai.js';
import { loadSave, writeSave, newSave, applyResult, buyBike, repairBike } from './game/progress.js';
import { createRenderer } from './render/renderer.js';
import { createInput } from './input/input.js';
import { createAudio } from './audio/audio.js';
import { createHud } from './ui/hud.js';
import { createMenus } from './ui/menus.js';
import { WEAPON_NAMES, WEAPON_ICONS, WEAPONS } from './game/combat.js';

const FIXED = 1 / 60;
const IDLE = { throttle: 0, brake: 0, steer: 0, punch: 0 };
const storage = (() => { try { return window.localStorage; } catch { return null; } })();
const params = new URLSearchParams(location.search);

const device = detectDevice();
document.documentElement.classList.toggle('touch', device.touch);
document.documentElement.classList.toggle('ios', device.ios);
let save = loadSave(storage);
if (save.settings.autoGas === undefined) save.settings.autoGas = true;
const persist = () => writeSave(storage, save);

const canvas = document.getElementById('gl');
const uiRoot = document.getElementById('ui');
function effectiveQuality() {
  const q = params.get('quality') || save.settings.quality;
  if (q && q !== 'auto') return q;
  // 'auto': the detected tier, lowered once per step if a race ran too slowly on this device
  const tiers = ['low', 'medium', 'high'];
  return tiers[Math.max(0, tiers.indexOf(device.quality) - (save.settings.autoDrop || 0))];
}
let gfxQuality = effectiveQuality();
device.fixedRes = params.has('fixedres');
let gfx = createRenderer(canvas, { ...device, quality: gfxQuality });
const input = createInput(device, uiRoot, () => save.settings);
const audio = createAudio();
const hud = createHud(uiRoot, device);
const menus = createMenus(uiRoot, device);
audio.mute(!save.settings.sound);

// top-right buttons during the race (touch: pause + camera)
const raceButtons = document.createElement('div');
raceButtons.className = 'race-buttons';
raceButtons.innerHTML = '<button data-b="cam" aria-label="Kamera">🎥</button><button data-b="pause" aria-label="Pause">⏸</button>';
uiRoot.appendChild(raceButtons);
raceButtons.addEventListener('click', (e) => {
  const b = e.target.closest('[data-b]');
  if (!b) return;
  if (b.dataset.b === 'pause') pauseGame();
  else toggleView();
});

const rotateHint = document.createElement('div');
rotateHint.className = 'rotate-hint';
rotateHint.innerHTML = '<div class="phone"></div><p>Bitte Gerät quer halten</p>';
uiRoot.appendChild(rotateHint);

// ---------- loading screen ----------
const loader = document.createElement('div');
loader.className = 'loader';
loader.innerHTML = '<div class="ld-box"><small>Strecke wird gebaut</small><div class="ld-track"></div><div class="ld-bar"><i></i></div><div class="ld-step"></div><p class="ld-tip"></p></div>';
uiRoot.appendChild(loader);
const TIPS = [
  'Wer mitten im Schlag getroffen wird, kann seine Waffe verlieren – schnapp sie dir!',
  'Baseballschläger, Eisenrohr und Brecheisen treffen härter, brauchen aber länger.',
  'Leitplanken und Gegenverkehr kosten dich mehr als jeder Faustschlag.',
  'Steht die Polizei neben dir, wenn du stürzt, wird es teuer.',
  'Kaputte Maschine? Repariere sie in der Werkstatt, bevor es zu spät ist.',
  'Kamera wechseln mit C oder dem Kamera-Knopf – das Cockpit ist schneller als es aussieht.',
];
function showLoader(title) {
  loader.querySelector('.ld-track').textContent = title;
  loader.querySelector('.ld-tip').textContent = TIPS[Math.floor(Math.random() * TIPS.length)];
  setLoad(0, '');
  loader.classList.add('on');
}
function setLoad(p, label) {
  loader.querySelector('.ld-bar i').style.width = Math.round(p * 100) + '%';
  loader.querySelector('.ld-step').textContent = label ? label + ' …' : '';
}
function hideLoader() { loader.classList.remove('on'); }
// Builds the 3D world for a race; false if a newer build replaced it.
async function loadWorld(r, onProgress) {
  try { await gfx.setRace(r, onProgress); }
  catch (e) { if (e && e.message === 'superseded') return false; throw e; }
  return race === r;
}

// ---------- state ----------
let mode = 'menu'; // menu | loading | race | paused | result
let race = null;
let demo = false;
let acc = 0;
let resultTimer = 0;
let lastTrackId = TRACKS[0].id;
const throttle = { bump: 0, scrape: 0 };

function newRace(trackId, isDemo = false) {
  const def = trackById(trackId);
  const r = new Race(def, {
    level: save.level,
    bike: bikeById(save.bikeId),
    bikeDamage: isDemo ? 0 : save.bikeDamage,
    seed: (Date.now() % 100000) | 0,
    playerName: 'Du',
  });
  if (isDemo) r.player.ai = makeBrain({ skill: 0.85, aggression: 0.7 }, r.rng);
  return r;
}

function ensureRendererQuality() {
  const q = effectiveQuality();
  if (q !== gfxQuality) {
    gfx.dispose();
    gfx.renderer.dispose();
    gfxQuality = q;
    gfx = createRenderer(canvas, { ...device, quality: q });
  }
}

// If the device can't hold ~25 fps even at the lowest render scale, step the 'auto' quality down for the next race.
let slowT = 0;
function watchPerf(dt) {
  const { frameAvg, resScale } = gfx.perf;
  if (frameAvg > 38 && resScale <= 0.56) slowT += dt; else slowT = Math.max(0, slowT - dt * 0.5);
  if (slowT > 8 && !params.get('quality') && (save.settings.quality || 'auto') === 'auto' && gfxQuality !== 'low') {
    slowT = -1e9;   // once per race
    save.settings.autoDrop = (save.settings.autoDrop || 0) + 1;
    persist();
    hud.message('Grafik wird ab dem nächsten Rennen angepasst', 'small', 2.5);
  }
}

function startDemo(onProgress) {
  demo = true;
  const t = TRACKS[Math.floor(Math.random() * TRACKS.length)];
  const r = newRace(t.id, true);
  r.countdown = 0;
  // jump a bit into the race for a lively scene
  for (let i = 0; i < 60 * 6; i++) r.step(FIXED, aiInput(r.player, r, FIXED));
  r.drainEvents();
  race = r;
  return loadWorld(r, onProgress);
}

async function startRace(trackId) {
  ensureRendererQuality();
  lastTrackId = trackId;
  demo = false;
  const r = newRace(trackId);
  race = r;
  mode = 'loading';
  menus.hide();
  hud.show(false);
  raceButtons.classList.remove('on');
  input.setEnabled(false);
  audio.silenceEngines();
  audio.unlock();
  showLoader(r.trackDef.name);
  slowT = 0;
  if (!(await loadWorld(r, setLoad))) return;
  hideLoader();
  hud.show(true);
  hud.message('Bereit?', 'big', 1.2);
  mode = 'race';
  acc = 0;
  resultTimer = 0;
  input.setEnabled(false);
  input.setLayout(save.settings.touchLayout);
  input.enableTilt(device.touch && save.settings.touchLayout === 'tilt');
  raceButtons.classList.add('on');
  audio.unlock();
}

function pauseGame() {
  if (mode !== 'race') return;
  mode = 'paused';
  input.setEnabled(false);
  audio.silenceEngines();
  menus.pause({
    resume: resumeGame,
    view: () => { toggleView(); pauseMenuRefresh(); },
    sound: () => { save.settings.sound = !save.settings.sound; audio.mute(!save.settings.sound); persist(); pauseMenuRefresh(); },
    restart: () => startRace(lastTrackId),
    quit: () => { save.bikeDamage = Math.min(100, Math.round(race.player.bikeDamage)); persist(); goMenu(); },
  }, save);
}
function pauseMenuRefresh() { mode = 'race'; pauseGame(); }
function resumeGame() {
  if (mode !== 'paused') return;
  menus.hide();
  mode = 'race';
  if (race.countdown <= 0 && !race.result) input.setEnabled(true);
  audio.resume();
  if (race.sirenOn) audio.siren(true);
}

function toggleView() {
  save.settings.view = save.settings.view === 'cockpit' ? 'chase' : 'cockpit';
  persist();
}

function goMenu() {
  mode = 'menu';
  input.setEnabled(false);
  hud.show(false);
  raceButtons.classList.remove('on');
  audio.silenceEngines();
  startDemo();
  showTitle();
}

// ---------- menus ----------
function click() { audio.unlock(); audio.sfx('click'); }
function showTitle() {
  menus.title(save, {
    race: () => { click(); showTracks(); },
    garage: () => { click(); showGarage(); },
    settings: () => { click(); showSettings(); },
    help: () => { click(); menus.help({ back: () => { click(); showTitle(); } }); },
  });
}
function showTracks() {
  menus.tracks(save, {
    back: () => { click(); showTitle(); },
    pick: (id) => { click(); startRace(id); },
    repair: () => { repairBike(save); persist(); audio.sfx('cash'); showTracks(); },
  });
}
function showGarage() {
  menus.garage(save, {
    back: () => { click(); showTitle(); },
    buy: (id) => { const r = buyBike(save, id); if (r.ok) { persist(); audio.sfx('cash'); } showGarage(); },
    repair: () => { repairBike(save); persist(); audio.sfx('cash'); showGarage(); },
  });
}
function showSettings() {
  menus.settings(save, {
    back: () => { click(); showTitle(); },
    set: async (arg) => {
      click();
      const [k, raw] = arg.split(':');
      const v = raw === 'true' ? true : raw === 'false' ? false : raw;
      if (k === 'touchLayout' && v === 'tilt') {
        const ok = await input.enableTilt(true);
        input.enableTilt(false);
        if (!ok) { menus.notice('Neigungssteuerung ist in diesem Browser nicht erlaubt.', { ok: () => showSettings() }); return; }
      }
      save.settings[k] = v;
      if (k === 'sound') audio.mute(!v);
      persist();
      if (k === 'quality') { save.settings.autoDrop = 0; persist(); ensureRendererQuality(); startDemo(); }
      showSettings();
    },
    reset: () => menus.confirm('Spielstand wirklich löschen?', {
      yes: () => { save = newSave(); save.settings.autoGas = true; persist(); showSettings(); },
      no: () => showSettings(),
    }),
  });
}

function showResults() {
  const res = race.result;
  const outcome = applyResult(save, { trackId: race.trackDef.id, place: res.place, bikeDamage: res.bikeDamage, busted: res.busted, fine: res.fine, knockouts: res.knockouts });
  persist();
  mode = 'result';
  input.setEnabled(false);
  hud.show(false);
  raceButtons.classList.remove('on');
  audio.silenceEngines();
  if (outcome.prize) setTimeout(() => audio.sfx('cash'), 400);
  menus.results(race, res, outcome, save, {
    continue: () => { click(); goMenuTracks(); },
    again: () => { click(); startRace(lastTrackId); },
  });
}
function goMenuTracks() { goMenu(); showTracks(); }

// ---------- race events → sound, HUD, effects ----------
function near(r) { return r && Math.abs(r.s - race.player.s) < 45; }
function handleEvents() {
  const p = race.player;
  for (const e of race.drainEvents()) {
    switch (e.type) {
      case 'count': if (e.n > 0) { hud.message(String(e.n), 'big count', 0.9); audio.sfx('count'); } break;
      case 'go': hud.message('LOS!', 'big go', 1.0); audio.sfx('go'); input.setEnabled(true); break;
      case 'swing': if (near(e.rider)) audio.sfx('swing'); break;
      case 'hit':
        if (near(e.target)) {
          audio.sfx(e.weapon ? 'hitHeavy' : 'hit');
          gfx.puff('hit', race, e.target);
        }
        if (e.target === p) { gfx.shake(WEAPONS[e.weapon]?.heavy ? 1.0 : 0.7); hud.el.classList.add('hurt'); setTimeout(() => hud.el.classList.remove('hurt'), 180); if (navigator.vibrate) navigator.vibrate(40); }
        if (e.attacker === p && e.knockedOut) { hud.message(`K.O.! ${e.target.name}`, 'ko', 1.4); audio.sfx('knockout'); }
        if (e.attacker === p && e.weaponTaken) setTimeout(() => hud.message(`${WEAPON_ICONS[e.weaponTaken] || ''} ${WEAPON_NAMES[e.weaponTaken]} erbeutet!`, 'loot', 1.6), e.knockedOut ? 700 : 0);
        if (e.target === p && e.weaponTaken) hud.message(`${WEAPON_NAMES[e.weaponTaken]} verloren!`, 'bad', 1.4);
        break;
      case 'crash':
        if (near(e.rider)) { audio.sfx('crash'); gfx.puff('crash', race, e.rider); }
        if (e.rider === p) { gfx.shake(1.2); if (!race.result) hud.message('STURZ!', 'bad', 1.4); if (navigator.vibrate) navigator.vibrate([60, 40, 80]); }
        break;
      case 'remount': if (!race.result) hud.message('Weiter geht’s!', '', 0.9); break;
      case 'horn': audio.sfx('horn'); break;
      case 'siren': audio.siren(e.on && mode === 'race'); break;
      case 'cop': hud.message('🚨 Polizei!', 'bad', 1.6); break;
      case 'scrape': if (throttle.scrape <= 0) { audio.sfx('scrape'); gfx.puff('spark', race, e.rider); throttle.scrape = 0.15; } break;
      case 'bump': if (throttle.bump <= 0) { audio.sfx('bump'); throttle.bump = 0.25; } break;
      case 'finish': if (e.rider === p) { hud.message(`ZIEL! Platz ${e.place}`, e.place <= 3 ? 'go big' : 'big', 3); audio.sfx('finish'); } break;
      case 'busted': hud.message('VERHAFTET!', 'bad big', 3); audio.sfx('busted'); break;
      case 'wrecked': hud.message('TOTALSCHADEN!', 'bad big', 3); audio.sfx('busted'); break;
      case 'result': resultTimer = 3.2; input.setEnabled(false); break;
      default: break;
    }
  }
}

// ---------- main loop ----------
let last = performance.now();
let portrait = false;
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
  last = now;
  if (!race) return;

  const wasPortrait = portrait;
  portrait = device.touch && window.innerHeight > window.innerWidth * 1.05;
  rotateHint.classList.toggle('on', portrait && (mode === 'race' || mode === 'paused'));
  if (portrait && !wasPortrait && mode === 'race') pauseGame();

  for (const a of input.actions()) {
    if (a === 'pause') { if (mode === 'race') pauseGame(); else if (mode === 'paused') resumeGame(); }
    if (a === 'camera' && (mode === 'race' || mode === 'paused')) toggleView();
    if (a === 'mute') { save.settings.sound = !save.settings.sound; audio.mute(!save.settings.sound); persist(); }
  }

  throttle.bump -= dt; throttle.scrape -= dt;
  if (mode === 'race' || (mode === 'menu' || mode === 'result') && demo) {
    acc += dt;
    let steps = 0;
    while (acc >= FIXED && steps < 4) {
      const inp = demo ? aiInput(race.player, race, FIXED) : input.state(FIXED);
      race.step(FIXED, inp);
      acc -= FIXED; steps++;
    }
    if (steps === 4) acc = 0;
    if (!demo && mode === 'race') watchPerf(dt);
    if (demo) {
      race.drainEvents();
      if (race.player.finished || race.time > 150) startDemo();
    } else {
      handleEvents();
      hud.update(race, dt);
      audio.update(race, dt);
      if (resultTimer > 0) { resultTimer -= dt; if (resultTimer <= 0) showResults(); }
    }
  }
  gfx.sync(race, mode === 'paused' ? 0 : dt, demo ? 'chase' : save.settings.view);
  gfx.render(dt);
}

window.addEventListener('resize', () => { gfx.resize(); hud.resize(); });
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { pauseGame(); audio.suspend(); }
});
window.addEventListener('pagehide', persist);
// first gesture unlocks audio (iOS)
const unlock = () => audio.unlock();
window.addEventListener('pointerdown', unlock, { passive: true });
window.addEventListener('keydown', unlock);
// block pinch zoom / double-tap zoom on iOS
document.addEventListener('gesturestart', (e) => e.preventDefault());
document.addEventListener('dblclick', (e) => e.preventDefault(), { passive: false });

// boot: the title menu waits behind the splash until the first world is built
const boot = document.getElementById('boot');
const bootBar = boot.querySelector('.boot-bar i');
bootBar.classList.add('det');
showTitle();
startDemo((p) => { bootBar.style.width = Math.round(p * 100) + '%'; }).finally(() => {
  boot.classList.add('done');
  setTimeout(() => boot.remove(), 600);
});
window.__game = { get race() { return race; }, get mode() { return mode; }, get gfx() { return gfx; }, startRace, device };
requestAnimationFrame(frame);
