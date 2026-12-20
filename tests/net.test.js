import { describe, it, expect } from 'vitest';
import { buildOnlineRace, makeRoomCode, normalizeCode } from '../src/net/online.js';

const GAS = { throttle: 1, brake: 0, steer: 0, punch: 0 };
const cfg = { trackId: 'gruenland', seed: 4242, level: 2, humans: [{ id: 0, name: 'Anna', bikeId: 'falke' }, { id: 1, name: 'Ben', bikeId: 'viper' }] };

// Runs a host and a client side by side, passing messages every few frames (like ~15 Hz).
function pair(steps, { clientInput = () => GAS, hostInput = () => GAS } = {}) {
  const host = buildOnlineRace(cfg, 0, 'host');
  const client = buildOnlineRace(cfg, 1, 'client');
  const dt = 1 / 60;
  for (let i = 0; i < steps; i++) {
    host.step(dt, hostInput(host, i));
    client.step(dt, clientInput(client, i));
    if (i % 4 === 0) {
      host.netUpdate(host.byId(1), client.localState());
      for (const m of client.outbox.splice(0)) if (m.t === 'punch') host.netPunch(host.byId(1), m.side);
      client.applySnapshot(host.snapshot());
      for (const m of host.outbox.splice(0)) if (m.t === 'hit') client.applyNetHit(m);
    }
    host.drainEvents(); client.drainEvents();
  }
  return { host, client };
}

describe('online races', () => {
  it('host and client build the same track and grid', () => {
    const host = buildOnlineRace(cfg, 0, 'host');
    const client = buildOnlineRace(cfg, 1, 'client');
    expect(client.finishS).toBe(host.finishS);
    expect(client.riders.map((r) => r.name)).toEqual(host.riders.map((r) => r.name));
    expect(client.player.id).toBe(1);
    expect(client.player.name).toBe('Ben');
    expect(host.player.name).toBe('Anna');
    // the host simulates the AI, the client nobody but itself
    expect(host.riders.filter((r) => r.puppet).map((r) => r.id)).toEqual([1]);
    expect(client.riders.filter((r) => r.puppet).length).toBe(7);
  });

  it('both sides agree on where everyone is', () => {
    const { host, client } = pair(60 * 14);
    for (const r of host.riders) {
      const c = client.byId(r.id);
      expect(Math.abs(c.s - r.s)).toBeLessThan(4);
    }
    expect(Math.abs(host.byId(1).s - client.player.s)).toBeLessThan(4);
    expect(client.player.s).toBeGreaterThan(120);
    // traffic is mirrored
    expect(client.traffic.cars.length).toBe(host.traffic.cars.length);
  });

  it('a client punch is resolved by the host and the damage reaches the victim', () => {
    const host = buildOnlineRace({ ...cfg, traffic: false, police: false }, 0, 'host');
    const client = buildOnlineRace({ ...cfg, traffic: false, police: false }, 1, 'client');
    host.countdown = client.countdown = 0;
    // put Ben right next to Anna (on her left), both standing still
    for (const race of [host, client]) {
      Object.assign(race.byId(0), { s: 100, x: 1, speed: 0 });
      Object.assign(race.byId(1), { s: 100, x: -0.3, speed: 0 });
    }
    const IDLE = { throttle: 0, brake: 0, steer: 0, punch: 0 };
    host.netUpdate(host.byId(1), client.localState());
    client.step(1 / 60, { ...IDLE, punch: 1 });
    const punch = client.outbox.splice(0).find((m) => m.t === 'punch');
    expect(punch).toBeTruthy();
    host.netPunch(host.byId(1), punch.side);
    const before = host.player.health;
    for (let i = 0; i < 20; i++) host.step(1 / 60, IDLE);
    expect(host.player.health).toBeLessThan(before);
    const hit = host.outbox.find((m) => m.t === 'hit');
    expect(hit).toMatchObject({ a: 1, b: 0 });
  });

  it('a host hit on a client is applied on the client', () => {
    const client = buildOnlineRace(cfg, 1, 'client');
    const h0 = client.player.health;
    client.applyNetHit({ a: 0, b: 1, dmg: 20, side: -1, ko: false, taken: null });
    expect(client.player.health).toBe(h0 - 20);
    client.player.weapon = 'bat';
    client.applyNetHit({ a: 0, b: 1, dmg: 99, side: -1, ko: true, taken: 'bat' });
    expect(client.player.state).toBe('crash');
    expect(client.player.weapon).toBe(null);
    const ev = client.drainEvents().filter((e) => e.type === 'hit');
    expect(ev.length).toBe(2);
  });

  it('room codes are short and readable', () => {
    const c = makeRoomCode();
    expect(c).toMatch(/^[A-Z2-9]{4}$/);
    expect(c).not.toMatch(/[01OIL]/);
    expect(normalizeCode(' ab-c d ')).toBe('ABCD');
  });
});
