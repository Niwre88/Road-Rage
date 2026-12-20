// Peer-to-peer rooms over WebRTC (PeerJS). The host registers a short room code at the free PeerJS
// broker; guests connect to it directly. All game data then flows browser to browser.
import { Peer } from 'peerjs';
import { PROTOCOL, MAX_PLAYERS, makeRoomCode, peerIdFor, normalizeCode } from './online.js';

const JOIN_TIMEOUT = 15000;
const PING_MS = 2000, DEAD_MS = 9000;   // closing a tab doesn't always close the WebRTC channel quickly

// ?peerserver=host:port uses a self-hosted PeerServer (local testing); otherwise the public PeerJS cloud.
function peerOptions() {
  const p = new URLSearchParams(location.search).get('peerserver');
  const base = { debug: 1 };
  if (!p) return base;
  const [host, port] = p.split(':');
  return { ...base, host, port: +port || 9000, path: '/', secure: location.protocol === 'https:' && host !== '127.0.0.1' && host !== 'localhost' };
}

function explain(err) {
  const t = err && err.type;
  if (t === 'peer-unavailable') return 'Raum nicht gefunden. Code richtig?';
  if (t === 'network' || t === 'server-error' || t === 'socket-error' || t === 'socket-closed') return 'Keine Verbindung zum Vermittlungsserver. Internet oder Firmen-Firewall prüfen.';
  if (t === 'browser-incompatible') return 'Dieser Browser unterstützt keine Direktverbindungen (WebRTC).';
  if (t === 'webrtc') return 'Direktverbindung fehlgeschlagen. Das Netzwerk (z.B. Firmen-WLAN) blockiert sie vermutlich.';
  return 'Verbindungsfehler' + (t ? ` (${t})` : '') + '.';
}

function makePeer(id) {
  return new Promise((resolve, reject) => {
    const peer = id ? new Peer(id, peerOptions()) : new Peer(peerOptions());
    const fail = (e) => { cleanup(); peer.destroy(); reject(e); };
    const ok = () => { cleanup(); resolve(peer); };
    const cleanup = () => { peer.off('open', ok); peer.off('error', fail); };
    peer.on('open', ok);
    peer.on('error', fail);
  });
}

// Host side. on: { join(id, hello), leave(id), message(id, msg), error(text) }
export async function hostRoom(on) {
  let peer = null, code = null;
  for (let tries = 0; tries < 6 && !peer; tries++) {
    code = makeRoomCode();
    try { peer = await makePeer(peerIdFor(code)); }
    catch (e) { if (e.type !== 'unavailable-id') throw new Error(explain(e)); }
  }
  if (!peer) throw new Error('Kein freier Raumcode gefunden. Bitte nochmal versuchen.');

  const conns = new Map();   // slot id -> DataConnection
  let closed = false;
  const freeSlot = () => { for (let i = 1; i < MAX_PLAYERS; i++) if (!conns.has(i)) return i; return -1; };

  const seen = new Map();   // DataConnection -> last time we heard from it
  const beat = setInterval(() => {
    const now = Date.now();
    for (const [id, c] of conns) {
      if (c.open) c.send({ t: 'ping' });
      if (now - (seen.get(c) || now) > DEAD_MS) { conns.delete(id); c.close(); on.leave(id); }
    }
  }, PING_MS);

  peer.on('connection', (conn) => {
    let id = -1;
    conn.on('data', (msg) => {
      if (!msg || typeof msg !== 'object') return;
      seen.set(conn, Date.now());
      if (msg.t === 'ping') return;
      if (id < 0) {
        if (msg.t !== 'hello') return;
        if (msg.v !== PROTOCOL) { conn.send({ t: 'refuse', why: 'Andere Spielversion – bitte beide die Seite neu laden.' }); setTimeout(() => conn.close(), 300); return; }
        id = on.canJoin && !on.canJoin() ? -2 : freeSlot();
        if (id === -2) { id = -1; conn.send({ t: 'refuse', why: 'Das Rennen läuft schon. Warte, bis der Host zurück in der Lobby ist.' }); setTimeout(() => conn.close(), 300); return; }
        if (id < 0) { conn.send({ t: 'refuse', why: 'Der Raum ist voll.' }); setTimeout(() => conn.close(), 300); return; }
        conns.set(id, conn);
        conn.send({ t: 'welcome', id });
        on.join(id, msg);
        return;
      }
      on.message(id, msg);
    });
    const gone = () => { if (id >= 0 && conns.get(id) === conn) { conns.delete(id); on.leave(id); } };
    conn.on('close', gone);
    conn.on('error', gone);
  });
  peer.on('disconnected', () => { if (!closed) peer.reconnect(); });   // broker link only; open games keep running
  peer.on('error', (e) => { if (e.type !== 'peer-unavailable') on.error && on.error(explain(e)); });

  return {
    code,
    send(id, msg) { const c = conns.get(id); if (c && c.open) c.send(msg); },
    broadcast(msg) { for (const c of conns.values()) if (c.open) c.send(msg); },
    kick(id) { const c = conns.get(id); if (c) c.close(); },
    get count() { return conns.size; },
    close() { closed = true; clearInterval(beat); for (const c of conns.values()) c.close(); peer.destroy(); },
  };
}

// Guest side. on: { message(msg), close(reason) }. Resolves once the host has welcomed us.
export async function joinRoom(rawCode, hello, on) {
  const code = normalizeCode(rawCode);
  if (code.length !== 4) throw new Error('Der Raumcode hat 4 Zeichen.');
  let peer;
  try { peer = await makePeer(null); } catch (e) { throw new Error(explain(e)); }
  return new Promise((resolve, reject) => {
    let settled = false, closed = false, lastSeen = Date.now(), beat = 0;
    const lost = (why) => { if (closed) return; closed = true; clearInterval(beat); peer.destroy(); on.close(why); };
    const conn = peer.connect(peerIdFor(code), { serialization: 'json', reliable: true });
    const timer = setTimeout(() => fail(new Error('Keine Antwort vom Host. Code prüfen – oder das Netzwerk blockiert Direktverbindungen.')), JOIN_TIMEOUT);
    function fail(err) {
      if (settled) return;
      settled = true; clearTimeout(timer); peer.destroy(); reject(err);
    }
    peer.on('error', (e) => { if (!settled) fail(new Error(explain(e))); else if (e.type !== 'peer-unavailable' && e.type !== 'network' && e.type !== 'server-error') lost(explain(e)); });
    conn.on('open', () => conn.send({ t: 'hello', v: PROTOCOL, ...hello }));
    conn.on('data', (msg) => {
      if (!msg || typeof msg !== 'object') return;
      lastSeen = Date.now();
      if (msg.t === 'ping') return;
      if (!settled) {
        if (msg.t === 'welcome') {
          settled = true; clearTimeout(timer);
          beat = setInterval(() => {
            if (conn.open) conn.send({ t: 'ping' });
            if (Date.now() - lastSeen > DEAD_MS) lost('Verbindung zum Host verloren.');
          }, PING_MS);
          resolve({
            code, id: msg.id,
            send(m) { if (conn.open) conn.send(m); },
            close() { closed = true; clearInterval(beat); conn.close(); peer.destroy(); },
          });
        } else if (msg.t === 'refuse') fail(new Error(msg.why));
        return;
      }
      on.message(msg);
    });
    conn.on('close', () => {
      if (!settled) fail(new Error('Der Host hat die Verbindung beendet.'));
      else lost('Verbindung zum Host verloren.');
    });
  });
}
