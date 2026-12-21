// Online race setup shared by host and clients: everyone builds the same Race from the same config,
// then decides who is simulated locally and who comes from the network.
import { Race } from '../game/race.js';
import { bikeById, trackById } from '../core/data.js';

export const PROTOCOL = 1;
export const MAX_PLAYERS = 6;
export const HUMAN_COLORS = [0xf5f5f5, 0xffd23f, 0x35c6d8, 0xff6fb5, 0x9be15d, 0xff8a3d];
export const SEND_HZ = 15;
export const EMOTES = ['👊 Komm her!', '😂', '🔥 Zu langsam!', '👋 Bis gleich!'];
// what computer rivals shout after a hit on you (offline flavour)
export const TAUNTS = ['Zu langsam!', 'Bleib liegen!', 'Das war meins!', 'Aus dem Weg!', 'Schon müde?', 'Nächstes Mal!'];

// cfg: { trackId, seed, level, humans: [{ id, name, bikeId }] } — id 0 is the host.
export function buildOnlineRace(cfg, localId, role) {
  const host = cfg.humans.find((h) => h.id === 0);
  const race = new Race(trackById(cfg.trackId), {
    level: cfg.level, seed: cfg.seed, bike: bikeById(host.bikeId), bikeDamage: 0, playerName: host.name,
    traffic: cfg.traffic !== false, police: cfg.police !== false, weather: cfg.weather || 'clear',
  });
  for (const h of cfg.humans) race.makeHuman(h.id, { name: h.name, bike: bikeById(h.bikeId), color: HUMAN_COLORS[h.id % HUMAN_COLORS.length] });
  race.setLocal(localId);
  race.net = role;
  race.online = true;
  for (const r of race.riders) {
    if (r === race.player) continue;
    // the host keeps simulating the AI; a client only simulates itself
    if (role === 'client' || r.human) race.setPuppet(r);
  }
  return race;
}

// Short room codes without look-alike characters.
const CODE_CHARS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
export function makeRoomCode(rng = Math.random, n = 4) {
  let s = '';
  for (let i = 0; i < n; i++) s += CODE_CHARS[Math.floor(rng() * CODE_CHARS.length)];
  return s;
}
export function normalizeCode(s) {
  return String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4);
}
export const peerIdFor = (code) => 'roadrage-v' + PROTOCOL + '-' + code.toLowerCase();
