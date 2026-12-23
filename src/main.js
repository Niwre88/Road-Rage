// Road Rage – game flow: menus, demo race in the background, races, results.
import { detectDevice } from './core/device.js';
import { TRACKS, bikeById, trackById } from './core/data.js';
import { Race } from './game/race.js';
import { aiInput, makeBrain } from './game/ai.js';
import { loadSave, writeSave, newSave, applyResult, buyBike, repairBike, buyTune, setPaint, recordTime, rememberRace, nemesisOf, bestKey } from './game/progress.js';
import { loadModels } from './render/assets.js';
import { createRenderer } from './render/renderer.js';
import { createInput } from './input/input.js';
import { createPadNav } from './input/padnav.js';
import { createAudio } from './audio/audio.js';
import { createHud } from './ui/hud.js';
import { createMenus } from './ui/menus.js';
import { WEAPON_NAMES, WEAPON_ICONS, WEAPONS, aimAt } from './game/combat.js';
import { pickWeather, weatherOf } from './game/weather.js';
import { Recorder, Replay } from './game/replay.js';
import { buildOnlineRace, HUMAN_COLORS, SEND_HZ, normalizeCode, EMOTES, TAUNTS } from './net/online.js';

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
const padNav = createPadNav(uiRoot);
audio.mute(!save.settings.sound);
audio.setMusic(save.settings.music !== false);

// top-right buttons during the race (touch: pause + camera)
const raceButtons = document.createElement('div');
raceButtons.className = 'race-buttons';
raceButtons.innerHTML = '<button data-b="cam" aria-label="Kamera">🎥</button><button data-b="pause" aria-label="Pause">⏸</button>'
  + '<button data-b="emotes" class="rb-online" aria-label="Sprüche">💬</button><div class="emote-row">'
  + EMOTES.map((e, i) => `<button data-b="emote" data-i="${i}">${e}</button>`).join('') + '</div>';
uiRoot.appendChild(raceButtons);

// replay overlay: label, current clip, skip / end
const replayBar = document.createElement('div');
replayBar.className = 'replay-bar';
replayBar.innerHTML = '<div class="rp-tag"><i></i>WIEDERHOLUNG</div><div class="rp-title"></div><div class="rp-slow">ZEITLUPE</div>'
  + '<div class="rp-buttons"><button data-r="skip">Weiter ⏭</button><button data-r="end">Beenden ✕</button></div>';
uiRoot.appendChild(replayBar);
replayBar.addEventListener('click', (e) => {
  const b = e.target.closest('[data-r]');
  if (!b || !replay) return;
  click();
  if (b.dataset.r === 'skip') { if (!replay.nextClip()) endReplay(); else clipStarted(); }
  else endReplay();
});
raceButtons.addEventListener('click', (e) => {
  const b = e.target.closest('[data-b]');
  if (!b) return;
  if (b.dataset.b === 'pause') pauseGame();
  else if (b.dataset.b === 'emotes') raceButtons.classList.toggle('emotes-open');
  else if (b.dataset.b === 'emote') { sendEmote(+b.dataset.i); raceButtons.classList.remove('emotes-open'); }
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
  'Liegst du neben der Polizei am Boden? Sofort nach dem Aufsteigen Vollgas, dann entkommst du noch.',
  'Vor engen Kurven zeigt ein Pfeil, wie schnell du sein darfst. Wer zu schnell ist, rutscht nach außen.',
  'Dicht hinter anderen fährst du im Windschatten schneller. Dann ausscheren und überholen!',
  'Knapp am Gegenverkehr vorbei gibt Nitro – aber nur, wenn du nicht triffst.',
  'In der Luft kannst du weder lenken noch bremsen. Vor einer Kuppe also schon richtig stehen.',
  'Tank und Grizzly rammen, Mara haut lieber ab, Kralle hat es auf deine Waffe abgesehen.',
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
let mode = 'menu'; // menu | lobby | loading | race | paused | result
let race = null;
let demo = false;
let acc = 0;
let resultTimer = 0;
let recorder = null, replay = null, replayBack = null, ghostRec = null;
const GHOST_HZ = 5;
let nitroSeen = 0, nitroFullSaid = false;
const ghostKey = (trackId, level) => 'roadrage-ghost:' + bestKey(trackId, level);
// ghosts recorded on an older road layout would ride through the fields: drop them
try {
  const cur = ghostKey('x', 1).split(':').pop();
  for (let i = storage.length - 1; i >= 0; i--) { const k = storage.key(i); if (k && k.startsWith('roadrage-ghost:') && !k.endsWith(':' + cur)) storage.removeItem(k); }
} catch { /* storage blocked */ }
function recordGhost() {
  const g = ghostRec;
  if (!g || g.race !== race || race.countdown > 0 || race.player.finished) return;
  while (race.time >= g.next) {
    const p = race.player;
    g.d.push(Math.round(p.s * 10) / 10, Math.round(p.x * 100) / 100, Math.round(p.lean * 100) / 100, Math.round(p.speed * 10) / 10);
    g.next += 1 / GHOST_HZ;
  }
}
function saveGhost(r) {
  if (!ghostRec || ghostRec.race !== r) return;
  try { localStorage.setItem(ghostKey(r.trackDef.id, r.level), JSON.stringify({ hz: GHOST_HZ, t: r.player.finishTime, bike: r.player.bike.id, d: ghostRec.d })); } catch { /* storage full */ }
}
function loadGhost(r) {
  try {
    const g = JSON.parse(localStorage.getItem(ghostKey(r.trackDef.id, r.level)) || 'null');
    return g && Array.isArray(g.d) && g.d.length > 8 ? g : null;
  } catch { return null; }
}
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
    weather: isDemo ? (Math.random() < 0.75 ? 'clear' : 'night') : (save.settings.weather || 'random'),   // the title backdrop should look inviting, never foggy
    tune: isDemo ? null : save.tune,
    paint: isDemo ? null : save.paint,
    nemesis: isDemo ? null : nemesisOf(save),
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
let slowT = 0, wasBoost = false;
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

function startRace(trackId) {
  lastTrackId = trackId;
  return launchRace(newRace(trackId));
}

// Shows the loading screen, builds the world, then hands over to the countdown.
async function launchRace(r) {
  ensureRendererQuality();
  demo = false;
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
  gfx.onLightning = (a) => { if (audio.thunder) audio.thunder(a); input.buzz(60, a * 0.4); };
  recorder = new Recorder(r);
  ghostRec = { race: r, next: 0, d: [] };
  audio.music('race', (r.trackDef.seed * 31 + (Date.now() % 997)) | 0);
  if (!(await loadWorld(r, setLoad))) return false;
  const ghost = r.online ? null : loadGhost(r);
  if (ghost) gfx.setGhost(ghost);
  const nm = r.riders.find((o) => o.nemesis);
  if (nm) setTimeout(() => { if (race === r) hud.message(`⚔ ${nm.name} will Rache für den K.O.!`, 'bad', 2.4); }, 4200);
  else if (ghost) setTimeout(() => { if (race === r) hud.message('👻 Dein Geist fährt mit: Bestzeit schlagen!', 'small', 2.2); }, 4200);
  hideLoader();
  hud.show(true);
  if (r.hold) hud.message('Warte auf die anderen …', '', 60);
  else hud.message('Bereit?', 'big', 1.2);
  const W = weatherOf(r.weather);
  if (W.id !== 'clear') setTimeout(() => { if (race === r) hud.message(`${W.icon} ${W.name}${W.wet ? ' – nasse Straße, weniger Grip!' : W.night ? ' – fahr nach Licht!' : ' – Sicht schlecht!'}`, 'small', 2.6); }, 1300);
  audio.weather && audio.weather(W);
  mode = 'race';
  acc = 0;
  resultTimer = 0;
  input.setEnabled(false);
  input.setLayout(save.settings.touchLayout);
  input.enableTilt(device.touch && save.settings.touchLayout === 'tilt');
  raceButtons.classList.add('on');
  raceButtons.classList.toggle('online', !!r.online);
  raceButtons.classList.remove('emotes-open');
  spectate = null;
  audio.unlock();
  return true;
}

function pauseGame() {
  if (mode !== 'race') return;
  if (race.online) { askLeaveOnline(); return; }   // an online race can't be paused for everyone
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
  audio.music('menu');
  startDemo();
  showTitle();
}

// ---------- online races ----------
let net = null;   // { role, link, myId, code, players, trackId, inRace, sendT, ready, hostLoaded }
const onlineState = { name: save.settings.name || '', code: normalizeCode(params.get('room') || ''), busy: '', error: '' };
const colorOf = (id) => HUMAN_COLORS[id % HUMAN_COLORS.length];
const cleanName = (n) => String(n || '').replace(/[<>&"]/g, '').trim().slice(0, 14) || 'Fahrer';
const okNum = (m, ...k) => k.every((x) => Number.isFinite(m[x]));

function showOnline() {
  mode = 'menu';
  menus.online(onlineState, {
    back: () => { click(); onlineState.error = ''; showTitle(); },
    host: () => { click(); readName(); startHosting(); },
    join: () => { click(); readName(); onlineState.code = normalizeCode(menus.el.querySelector('#on-code').value); startJoining(); },
  });
}
function readName() {
  onlineState.name = cleanName(menus.el.querySelector('#on-name')?.value);
  save.settings.name = onlineState.name;
  persist();
}
// PeerJS is only fetched when someone actually goes online.
const loadTransport = () => import('./net/transport.js').catch(() => { throw new Error('Online-Modul konnte nicht geladen werden. Internetverbindung prüfen.'); });
const me = () => ({ name: onlineState.name || 'Fahrer', bikeId: save.bikeId });

async function startHosting() {
  onlineState.busy = 'Raum wird erstellt …'; onlineState.error = ''; showOnline();
  try {
    const { hostRoom } = await loadTransport();
    const link = await hostRoom({
      canJoin: () => !net?.inRace,
      join: (id, hello) => {
        net.players.push({ id, name: cleanName(hello.name), bikeId: bikeById(hello.bikeId).id, color: colorOf(id) });
        audio.sfx('click');
        lobbyChanged();
      },
      leave: (id) => {
        const p = net?.players.find((o) => o.id === id);
        if (!net || !p) return;
        net.players = net.players.filter((o) => o.id !== id);
        net.ready.delete(id);
        if (net.inRace && race.online) { aiTakeover(id); hud.message(`${p.name} ist raus – die KI übernimmt`, '', 2); maybeGo(); }
        lobbyChanged();
      },
      message: hostMessage,
      error: (t) => { onlineState.error = t; if (mode === 'lobby') showLobby(); },
    });
    net = { role: 'host', link, myId: 0, code: link.code, trackId: lastTrackId, weather: save.settings.weather || 'random', players: [{ id: 0, ...me(), color: colorOf(0) }], inRace: false, sendT: 0, ready: new Set() };
    onlineState.busy = '';
    showLobby();
  } catch (e) {
    onlineState.busy = ''; onlineState.error = e.message; showOnline();
  }
}

async function startJoining() {
  if (onlineState.code.length !== 4) { onlineState.error = 'Bitte den 4-stelligen Raumcode eingeben.'; showOnline(); return; }
  onlineState.busy = 'Verbinde mit Raum ' + onlineState.code + ' …'; onlineState.error = ''; showOnline();
  try {
    const { joinRoom } = await loadTransport();
    const link = await joinRoom(onlineState.code, me(), { message: clientMessage, close: onlineLost });
    net = { role: 'client', link, myId: link.id, code: link.code, players: [], trackId: null, inRace: false, sendT: 0 };
    onlineState.busy = '';
    showLobby();
  } catch (e) {
    onlineState.busy = ''; onlineState.error = e.message; showOnline();
  }
}

let copiedT = 0;
function showLobby() {
  if (!net) return;
  mode = 'lobby';
  menus.lobby({ code: net.code, isHost: net.role === 'host', players: net.players, trackId: net.trackId, weather: net.weather || 'random', myId: net.myId, error: onlineState.error, copied: Date.now() - copiedT < 2500 }, {
    leave: () => { click(); leaveOnline(); },
    track: (id) => { click(); net.trackId = id; lobbyChanged(); },
    weather: (id) => { click(); net.weather = id; lobbyChanged(); },
    start: () => { click(); hostStart(); },
    share: () => { click(); shareRoom(); },
  });
}
function lobbyChanged() {
  if (!net) return;
  if (net.role === 'host') net.link.broadcast({ t: 'lobby', players: net.players, trackId: net.trackId, weather: net.weather });
  if (mode === 'lobby') showLobby();
}
async function shareRoom() {
  const url = location.origin + location.pathname + '?room=' + net.code;
  const text = `Road Rage – fahr gegen mich! Raumcode ${net.code}`;
  try {
    if (navigator.share && device.touch) { await navigator.share({ title: 'Road Rage', text, url }); return; }
    await navigator.clipboard.writeText(url);
    copiedT = Date.now();
  } catch { /* cancelled or not allowed */ }
  if (mode === 'lobby') showLobby();
}

function hostMessage(id, m) {
  if (!net) return;
  const r = race && race.online && net.inRace ? race.byId(id) : null;
  if (m.t === 'st' && r && r.puppet && okNum(m, 's', 'x', 'speed')) race.netUpdate(r, m);
  else if (m.t === 'punch' && r && r.puppet) race.netPunch(r, m.side > 0 ? 1 : -1);
  else if (m.t === 'kick' && r && r.puppet) race.netKick(r, m.side > 0 ? 1 : -1);
  else if (m.t === 'pick' && race && race.online && Number.isInteger(m.i)) race.netPick(m.i);
  else if (m.t === 'ready') { net.ready.add(id); maybeGo(); }
  else if (m.t === 'emote' && Number.isInteger(m.e) && EMOTES[m.e]) { showEmote(id, m.e); net.link.broadcast({ t: 'emote', id, e: m.e }); }
}
function clientMessage(m) {
  if (!net) return;
  const live = race && race.online && net.inRace;
  switch (m.t) {
    case 'lobby':
      net.players = m.players.map((p) => ({ ...p, name: cleanName(p.name) }));
      net.trackId = m.trackId;
      net.weather = typeof m.weather === 'string' ? m.weather : 'random';
      if (mode === 'lobby') showLobby();
      break;
    case 'start': startOnlineRace(m.cfg); break;
    case 'go': if (live) race.hold = false; break;
    case 'snap': if (live) race.applySnapshot(m); break;
    case 'hit': if (live) race.applyNetHit(m); break;
    case 'back': backToLobby(); break;
    case 'emote': if (live && Number.isInteger(m.e) && EMOTES[m.e] && m.id !== net.myId) showEmote(m.id, m.e); break;
  }
}

function hostStart() {
  const seed = (Date.now() % 100000) | 0;
  const cfg = { trackId: net.trackId, seed, level: save.level, weather: pickWeather(net.weather || 'random', trackById(net.trackId), seed, save.level), humans: net.players.map((p) => ({ id: p.id, name: p.name, bikeId: p.bikeId })) };
  net.ready = new Set();
  net.hostLoaded = false;
  net.link.broadcast({ t: 'start', cfg });
  startOnlineRace(cfg);
}
async function startOnlineRace(cfg) {
  net.inRace = true;
  net.sendT = 0;
  const r = buildOnlineRace(cfg, net.myId, net.role);
  r.hold = true;
  if (!(await launchRace(r)) || !net) return;
  if (net.role === 'client') net.link.send({ t: 'ready' });
  else {
    net.hostLoaded = true;
    clearTimeout(net.goTimer);
    net.goTimer = setTimeout(() => forceGo(), 25000);   // don't wait forever for a slow phone
    maybeGo();
  }
}
function maybeGo() {
  if (!net || net.role !== 'host' || !net.hostLoaded || !race.hold) return;
  if (net.players.every((p) => p.id === 0 || net.ready.has(p.id))) forceGo();
}
function forceGo() {
  if (!net || !race || !race.online || !race.hold) return;
  clearTimeout(net.goTimer);
  race.hold = false;
  net.link.broadcast({ t: 'go' });
}
function aiTakeover(id) {
  const r = race.byId(id);
  if (!r) return;
  race.setPuppet(r, false);
  r.human = false;
  r.ai = makeBrain({ skill: 0.8, aggression: 0.6 }, race.rng);
}
function netTick(dt) {
  net.sendT -= dt;
  const out = race.outbox.splice(0);
  if (net.role === 'host') {
    for (const m of out) net.link.broadcast(m);
    if (net.sendT <= 0) { net.sendT = 1 / SEND_HZ; net.link.broadcast(race.snapshot()); }
  } else {
    for (const m of out) net.link.send(m);
    if (net.sendT <= 0 && !race.hold) { net.sendT = 1 / SEND_HZ; net.link.send(race.localState()); }
  }
}
function backToLobby() {
  if (!net) return;
  net.inRace = false;
  clearTimeout(net.goTimer);
  input.setEnabled(false);
  hud.show(false);
  hideLoader();
  raceButtons.classList.remove('on');
  audio.silenceEngines();
  audio.siren(false);
  startDemo();
  showLobby();
}
function hostBackToLobby() {
  net.link.broadcast({ t: 'back' });
  backToLobby();
  lobbyChanged();
}
function leaveOnline() {
  if (net) { clearTimeout(net.goTimer); const l = net.link; net = null; l.close(); }
  hideLoader();
  audio.siren(false);
  goMenu();
}
function onlineLost(why) {
  if (!net) return;
  net = null;
  hideLoader();
  audio.siren(false);
  goMenu();
  menus.notice(why, { ok: () => { click(); showTitle(); } });
}
// ---------- emotes & taunts ----------
let emoteCooldown = 0;
function sendEmote(i) {
  if (!net || !race || !race.online || !EMOTES[i] || performance.now() < emoteCooldown) return;
  emoteCooldown = performance.now() + 1200;
  showEmote(net.myId, i);
  if (net.role === 'host') net.link.broadcast({ t: 'emote', id: net.myId, e: i });
  else net.link.send({ t: 'emote', e: i });
}
function showEmote(id, i) {
  const r = race && race.byId(id);
  if (!r) return;
  hud.bubble(r, EMOTES[i], 2.4);
  audio.sfx('emote');
}
function taunt(r) {
  if (!r || r.isPlayer || r.isCop || r.human) return;
  hud.bubble(r, TAUNTS[Math.floor(Math.random() * TAUNTS.length)], 2);
}

function askLeaveOnline() {
  input.setEnabled(false);
  menus.confirm(net && net.role === 'host' ? 'Rennen verlassen? Der Raum wird für alle geschlossen.' : 'Online-Rennen verlassen?', {
    yes: () => { click(); leaveOnline(); },
    no: () => { menus.hide(); if (race.countdown <= 0 && !race.result && !race.hold) input.setEnabled(true); },
  });
}

// ---------- menus ----------
function click() { audio.unlock(); audio.sfx('click'); }
function showTitle() {
  menus.title(save, {
    race: () => { click(); showTracks(); },
    online: () => { click(); if (net) showLobby(); else showOnline(); },
    garage: () => { click(); showGarage(); },
    settings: () => { click(); showSettings(); },
    help: () => { click(); menus.help({ back: () => { click(); showTitle(); } }); },
    install: () => { click(); installApp(); },
  }, installState());
}
// --- install as an app (PWA) ---
let installPrompt = null;
const standalone = () => matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches || navigator.standalone === true;
function installState() {
  if (standalone()) return null;
  if (installPrompt) return 'prompt';
  if (device.ios) return 'ios';
  return null;
}
async function installApp() {
  if (installPrompt) {
    const p = installPrompt; installPrompt = null;
    p.prompt();
    try { await p.userChoice; } catch { /* dismissed */ }
    if (mode === 'menu') showTitle();
  } else {
    menus.notice('So installierst du Road Rage: in Safari unten auf „Teilen“ tippen, dann „Zum Home-Bildschirm“. Danach startet das Spiel im Vollbild und läuft auch offline.', { ok: () => showTitle() });
  }
}
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  installPrompt = e;
  if (mode === 'menu' && uiRoot.querySelector('.title-screen')) showTitle();
});
window.addEventListener('appinstalled', () => { installPrompt = null; });
if ('serviceWorker' in navigator && import.meta.env.PROD && (location.protocol === 'https:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname))) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').then(() => Promise.all([navigator.serviceWorker.ready, loadModels()])).then(([reg]) => {
      const files = performance.getEntriesByType('resource').map((e) => e.name).filter((u) => u.startsWith(location.origin) && /\/(assets|models)\//.test(u));
      if (reg.active) reg.active.postMessage({ cache: files });
    }).catch(() => {});
  });
}
function showTracks() {
  menus.tracks(save, {
    back: () => { click(); showTitle(); },
    pick: (id) => { click(); startRace(id); },
    weather: (id) => { click(); save.settings.weather = id; persist(); showTracks(); },
    repair: () => { repairBike(save); persist(); audio.sfx('cash'); showTracks(); },
  });
}
function showGarage() {
  menus.garage(save, {
    thumb: (color, accent, kind) => (gfx.bikeThumb ? gfx.bikeThumb(color, accent, kind) : ''),
    back: () => { click(); showTitle(); },
    buy: (id) => { const r = buyBike(save, id); if (r.ok) { persist(); audio.sfx('cash'); } showGarage(); },
    tune: (part) => { const r = buyTune(save, part); if (r.ok) { persist(); audio.sfx('cash'); } showGarage(); },
    paint: (c) => { const r = setPaint(save, c === 'null' ? null : +c); if (r.ok) { persist(); audio.sfx('cash'); } showGarage(); },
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
      if (k === 'music') audio.setMusic(v);
      if (k === 'vibration' && v) input.buzz(60, 0.7);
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
  if (race.online) { showOnlineResults(); return; }
  const res = race.result;
  const outcome = applyResult(save, { trackId: race.trackDef.id, place: res.place, bikeDamage: res.bikeDamage, busted: res.busted, fine: res.fine, knockouts: res.knockouts });
  // best time + ghost
  const pl = race.player;
  if (pl.finished && !res.busted && !res.wrecked) {
    const rec = recordTime(save, race.trackDef.id, race.level, pl.finishTime);
    if (rec.record) { outcome.record = { time: pl.finishTime, prev: rec.prev }; saveGhost(race); }
    else outcome.best = rec.prev;
  }
  // rivals remember who knocked whom out
  const mem = { kos: [], koedBy: [], met: race.riders.filter((r) => !r.isPlayer).map((r) => r.name) };
  for (const e of recorder && recorder.race === race ? recorder.events : []) {
    if (e.type !== 'ko') continue;
    const a = race.byId(e.a), b = race.byId(e.b);
    if (!a || !b || a.isCop || b.isCop) continue;
    if (a.isPlayer) mem.kos.push(b.name); else if (b.isPlayer) mem.koedBy.push(a.name);
  }
  rememberRace(save, mem);
  const nm = race.riders.find((r) => r.nemesis);
  if (mem.kos.length) outcome.grudge = `${mem.kos[mem.kos.length - 1]} wird sich das merken …`;
  else if (nm && mem.koedBy.includes(nm.name)) outcome.grudge = `${nm.name} hat sich gerächt.`;
  persist();
  persist();
  mode = 'result';
  input.setEnabled(false);
  hud.show(false);
  raceButtons.classList.remove('on');
  audio.silenceEngines();
  if (outcome.prize) setTimeout(() => audio.sfx('cash'), 400);
  const handlers = {
    continue: () => { click(); goMenuTracks(); },
    again: () => { click(); startRace(lastTrackId); },
    replay: () => { click(); startReplay(() => menus.results(race, res, outcome, save, handlers, canReplay())); },
  };
  menus.results(race, res, outcome, save, handlers, canReplay());
}
function goMenuTracks() { goMenu(); showTracks(); }

// ---------- replay ----------
function canReplay() { return !!(recorder && recorder.race === race && recorder.frames.length > 20 && !race.online); }
function startReplay(back) {
  if (!canReplay()) return;
  replay = new Replay(recorder);
  if (replay.done) { replay = null; return; }
  replayBack = back;
  mode = 'replay';
  menus.hide();
  hud.show(false);
  audio.silenceEngines();
  replayBar.classList.add('on');
  clipStarted();
}
function clipStarted() {
  gfx.replayCut();
  const c = replay.clip;
  const e = c && c.event;
  const name = (id) => (race.byId(id) || {}).name || '?';
  let title = 'Zieleinlauf';
  if (e && e.type === 'ko') title = `K.O.! ${name(e.a)} erwischt ${name(e.b)}`;
  else if (e && e.type === 'crash') title = `Sturz: ${name(e.b)}`;
  else if (e && e.type === 'hit') title = `${name(e.a)} gegen ${name(e.b)}`;
  else if (e && e.type === 'finish') title = `Zieleinlauf – Platz ${e.place}`;
  replayBar.querySelector('.rp-title').textContent = `${replay.i + 1}/${replay.clips.length} · ${title}`;
}
function stepReplay(dt) {
  const i = replay.i;
  const more = replay.step(dt);
  if (!more) { endReplay(); return; }
  if (replay.i !== i) clipStarted();
  for (const e of replay.happened || []) {
    const b = race.byId(e.b);
    if (!b) continue;
    if (e.type === 'ko' || e.type === 'hit') { gfx.puff('hit', race, b); audio.hit(e.weapon, { kick: e.kick, ko: e.type === 'ko' }); }
    if (e.type === 'crash') { gfx.puff('crash', race, b); audio.sfx('crash'); }
  }
  replayBar.classList.toggle('slow', replay.rate < 0.6);
  gfx.sync(race, dt * replay.rate, 'replay', replay.focus);
}
function endReplay() {
  if (!replay) return;
  replay.restore();
  replay = null;
  replayBar.classList.remove('on', 'slow');
  gfx.replayEnd();
  mode = 'result';
  if (replayBack) replayBack();
}

// Online: the race keeps running behind the results (others may still be riding), so refresh the table.
let resultsFinished = 0, spectate = null;
function showOnlineResults() {
  resultsFinished = race.riders.filter((r) => r.finished).length;
  mode = 'result';
  input.setEnabled(false);
  hud.show(false);
  raceButtons.classList.remove('on');
  audio.silenceEngines();
  // watch someone who is still racing
  const racing = race.riders.filter((r) => r.human && !r.finished && r !== race.player);
  if (!spectate || spectate.finished || !racing.includes(spectate)) spectate = racing[0] || null;
  menus.onlineResults(race, net && net.role === 'host', {
    lobby: () => { click(); hostBackToLobby(); },
    again: () => { click(); if (net && net.role === 'host') hostStart(); },
    leave: () => { click(); leaveOnline(); },
    watch: () => {
      click();
      const list = race.riders.filter((r) => !r.finished && r !== race.player);
      spectate = list.length ? list[(list.indexOf(spectate) + 1) % list.length] : null;
      showOnlineResults();
    },
  }, spectate);
}

// ---------- race events → sound, HUD, effects ----------
function near(r) { return r && Math.abs(r.s - race.player.s) < 45; }
function handleEvents() {
  const p = race.player;
  for (const e of race.drainEvents()) {
    switch (e.type) {
      case 'count': if (e.n > 0) { hud.message(String(e.n), 'big count', 0.9); audio.sfx('count'); } break;
      case 'go':
        hud.message('LOS!', 'big go', 1.0); audio.sfx('go'); input.setEnabled(true);
        nitroFullSaid = false;
        if (save.stats.races < 3 && !race.online) {   // first races: explain the basics
          const k = device.touch;
          const hints = [
            [2.2, k ? '👊 Gegner neben dir? Die 👊-Tasten schlagen – das Zeichen 👊 zeigt, wen du triffst.' : '👊 Gegner neben dir? ← / → schlagen, ↑ / ↓ treten. 👊 über einem Gegner = in Reichweite.'],
            [8.5, k ? '⚡ Nitro: ⚡-Taste halten. Füllt sich von selbst, durch Treffer, K.O.s und blaue Kanister.' : '⚡ Nitro: Shift halten. Füllt sich von selbst, durch Treffer, K.O.s und blaue Kanister.'],
          ];
          for (const [t, text] of hints) setTimeout(() => { if (mode === 'race') hud.message(text, 'hint', 4.5); }, t * 1000);
        }
        break;
      case 'swing': if (near(e.rider)) audio.sfx('swing'); break;
      case 'miss': if (e.target === p && Math.random() < 0.3) hud.bubble(e.attacker, 'Daneben!', 1.0); break;
      case 'kickSwing': if (near(e.rider)) audio.sfx('kickSwing'); break;
      case 'hit':
        if (near(e.target)) {
          audio.hit(e.weapon, { kick: !!e.kick });
          gfx.puff('hit', race, e.target);
        }
        if (e.target === p) { gfx.shake(e.kick ? 0.9 : WEAPONS[e.weapon]?.heavy ? 1.0 : 0.7); hud.el.classList.add('hurt'); setTimeout(() => hud.el.classList.remove('hurt'), 180); input.buzz(40, 0.8); }
        if (e.attacker === p) input.buzz(18, 0.4);
        if (e.target === p && (e.knockedOut || Math.random() < 0.12)) taunt(e.attacker);
        if (e.attacker === p && e.kick && !e.knockedOut && e.target.state === 'crash') hud.message(`Abgedrängt! ${e.target.name}`, 'ko', 1.3);
        if (e.attacker === p && e.knockedOut) { hud.message(`K.O.! ${e.target.name}`, 'ko', 1.4); audio.sfx('knockout'); }
        if (e.attacker === p && e.weaponTaken) setTimeout(() => hud.message(`${WEAPON_ICONS[e.weaponTaken] || ''} ${WEAPON_NAMES[e.weaponTaken]} ${e.recovered ? 'zurückgeholt' : 'erbeutet'}!`, 'loot', 1.6), e.knockedOut ? 700 : 0);
        if (e.target === p && e.stolen) { hud.message(`${e.attacker.name} klaut deine Waffe!`, 'bad', 1.8); hud.bubble(e.attacker, 'Meins! 😏', 2); }
        else if (e.target === p && e.weaponTaken) hud.message(`${WEAPON_NAMES[e.weaponTaken]} verloren!`, 'bad', 1.4);
        break;
      case 'crash':
        if (near(e.rider)) { audio.sfx('crash'); gfx.puff('crash', race, e.rider); }
        if (e.rider === p) { gfx.shake(1.2); if (!race.result) hud.message('STURZ!', 'bad', 1.4); input.buzz(160, 1); }
        break;
      case 'remount': if (!race.result) hud.message('Weiter geht’s!', '', 0.9); break;
      case 'nearMiss':
        if (e.rider === p) { audio.sfx('nearMiss'); input.buzz(25, 0.5); hud.message(e.oncoming ? 'Knapp! +⚡⚡' : 'Knapp! +⚡', 'loot', 0.9); }
        break;
      case 'land':
        if (near(e.rider)) gfx.puff('land', race, e.rider);
        if (e.rider === p) { audio.sfx('land'); gfx.shake(Math.min(0.9, 0.15 + e.impact * 0.05)); input.buzz(35, 0.6); }
        break;
      case 'ram':
        if (near(e.target)) { audio.sfx('ram'); gfx.puff('spark', race, e.target); }
        if (e.target === p) { gfx.shake(0.8); input.buzz(60, 0.9); hud.message(`${e.attacker.name} rammt dich!`, 'bad', 1.1); }
        break;
      case 'arrest': audio.sfx('arrest'); break;
      case 'escaped': if (!race.result) hud.message('Entkommen!', 'go', 1.3); break;
      case 'horn': audio.sfx('horn'); break;
      case 'siren': audio.siren(e.on && mode === 'race'); break;
      case 'cop': hud.message('🚨 Polizei!', 'bad', 1.6); break;
      case 'roadblock': if (e.s - p.s < 900) { hud.message('🚧 Straßensperre voraus!', 'bad', 2); audio.sfx('roadblock'); } break;
      case 'pickup':
        if (e.rider === p) {
          audio.sfx('pickup'); input.buzz(20, 0.4);
          hud.message(e.kind === 'nitro' ? '⚡ Nitro!' : `${WEAPON_ICONS[e.kind] || ''} ${WEAPON_NAMES[e.kind]}!`, 'loot', 1.2);
        }
        break;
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
  padNav.update(dt, mode !== 'race' && mode !== 'replay');
  if (!race) return;

  const wasPortrait = portrait;
  portrait = device.touch && window.innerHeight > window.innerWidth * 1.05;
  rotateHint.classList.toggle('on', portrait && (mode === 'race' || mode === 'paused'));
  if (portrait && !wasPortrait && mode === 'race' && !race.online) pauseGame();

  for (const a of input.actions()) {
    if (a === 'pause') { if (mode === 'race') pauseGame(); else if (mode === 'paused') resumeGame(); }
    if (a === 'camera' && (mode === 'race' || mode === 'paused')) toggleView();
    if (a === 'mute') { save.settings.sound = !save.settings.sound; audio.mute(!save.settings.sound); persist(); }
    if (a.startsWith('emote') && mode === 'race' && race.online) sendEmote(+a.slice(5) - 1);
  }

  if (mode === 'replay') {
    stepReplay(dt);
    gfx.render(dt);
    return;
  }
  if (!bgWorker) simStep(dt);
  hud.updateBubbles(dt, (r) => gfx.project(r));
  {
    const p = race.player;
    const aim = mode === 'race' && !demo && p.state === 'ride' && race.countdown <= 0
      ? aimAt(p, 1, race.police.length ? [...race.riders, ...race.police] : race.riders) : null;
    hud.updateAim(aim && { rider: aim.target, side: aim.side }, (r) => gfx.project(r));
    // nitro: glow when it fills up noticeably, and say once per race when the tank is full
    const n = p.nitro || 0;
    if (n - nitroSeen > 0.08) { hud.el.querySelector('.bar.nitro').classList.remove('gain'); void hud.el.offsetWidth; hud.el.querySelector('.bar.nitro').classList.add('gain'); }
    if (mode === 'race' && n > 0.98 && !nitroFullSaid && !p.boost && save.stats.races < 5) {
      nitroFullSaid = true;
      hud.message(`⚡ Nitro voll – ${device.touch ? '⚡-Taste' : 'Shift'} halten!`, 'loot', 1.8);
    }
    nitroSeen = n;
  }
  const watching = mode === 'result' && race.online && spectate ? spectate : null;
  gfx.sync(race, mode === 'paused' ? 0 : dt, demo || watching ? 'chase' : save.settings.view, watching);
  gfx.render(dt);
}

// Simulation + network for one frame (also driven by a worker timer while an online race runs in a hidden tab).
function simStep(dt, maxSteps = 4) {
  throttle.bump -= dt; throttle.scrape -= dt;
  const online = race.online && net && net.inRace;
  if (mode === 'race' || (mode === 'result' && online) || (mode === 'menu' || mode === 'result' || mode === 'lobby') && demo) {
    acc += dt;
    let steps = 0;
    while (acc >= FIXED && steps < maxSteps) {
      const inp = demo ? aiInput(race.player, race, FIXED) : input.state(FIXED);
      race.step(FIXED, inp);
      acc -= FIXED; steps++;
    }
    if (steps === maxSteps) acc = 0;
    if (!demo && recorder && recorder.race === race && (mode === 'race' || mode === 'result')) recorder.capture();
    if (!demo && mode === 'race' && !race.online) recordGhost();
    if (!demo && mode === 'race') watchPerf(dt);
    if (online) netTick(dt);
    if (demo) {
      race.drainEvents();
      if (race.player.finished || race.time > 150) startDemo();
    } else if (mode === 'result') {
      race.drainEvents();
      // re-draw the table when someone else crosses the line
      const fin = race.riders.filter((r) => r.finished).length;
      if (fin !== resultsFinished) showOnlineResults();
    } else {
      handleEvents();
      hud.update(race, dt);
      const pl = race.player;
      if (pl.boost && !wasBoost) { audio.sfx('nitro'); gfx.shake(0.4); input.buzz(30, 0.5); }
      wasBoost = pl.boost;
      input.setNitro(pl.nitro || 0, pl.boost);
      audio.update(race, dt);
      if (resultTimer > 0) { resultTimer -= dt; if (resultTimer <= 0) showResults(); }
    }
  }
}

// Browsers stop animation frames in background tabs. In an online race a worker timer keeps the
// simulation (and the snapshots everyone else depends on) running until the tab is visible again.
let bgWorker = null, bgLast = 0;
function startBackgroundLoop() {
  if (bgWorker || !race || !race.online) return;
  try {
    bgWorker = new Worker(URL.createObjectURL(new Blob(['setInterval(() => postMessage(0), 33);'], { type: 'text/javascript' })));
  } catch { bgWorker = null; return; }
  bgLast = performance.now();
  bgWorker.onmessage = () => {
    const now = performance.now();
    const dt = Math.min(0.25, (now - bgLast) / 1000);
    bgLast = now;
    if (race && race.online && net && net.inRace) simStep(dt, 16);
  };
}
function stopBackgroundLoop() {
  if (!bgWorker) return;
  bgWorker.terminate();
  bgWorker = null;
  last = performance.now();
}


window.addEventListener('resize', () => { gfx.resize(); hud.resize(); });
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    if (!race?.online) pauseGame();
    else if (net && net.inRace) startBackgroundLoop();
    audio.suspend();
  } else {
    stopBackgroundLoop();
    if (mode === 'race') audio.resume();
  }
});
window.addEventListener('pagehide', persist);
// first gesture unlocks audio (iOS)
const unlock = () => { audio.unlock(); if (mode === 'menu' || mode === 'lobby') audio.music('menu'); };
window.addEventListener('pointerdown', unlock, { passive: true });
window.addEventListener('keydown', unlock);
// block pinch zoom / double-tap zoom on iOS
document.addEventListener('gesturestart', (e) => e.preventDefault());
document.addEventListener('dblclick', (e) => e.preventDefault(), { passive: false });

// boot: the title menu waits behind the splash until the first world is built
const boot = document.getElementById('boot');
const bootBar = boot.querySelector('.boot-bar i');
bootBar.classList.add('det');
if (onlineState.code) showOnline(); else showTitle();   // invitation links: ?room=CODE
// models first (a slow connection must not block the game: after 12 s the generated models are used)
Promise.race([loadModels(gfx.renderer), new Promise((ok) => setTimeout(ok, 12000))])
  .then(() => mode === 'menu' ? startDemo((p) => { bootBar.style.width = Math.round(p * 100) + '%'; }) : null).finally(() => {
  boot.classList.add('done');
  setTimeout(() => boot.remove(), 600);
});
window.__game = { get race() { return race; }, get mode() { return mode; }, get gfx() { return gfx; }, get net() { return net; }, startRace, device };
requestAnimationFrame(frame);
