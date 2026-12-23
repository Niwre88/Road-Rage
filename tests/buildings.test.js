import { describe, it, expect, vi } from 'vitest';
vi.mock('../src/render/assets.js', () => ({ getModel: () => ({ parts: {} }) }));
vi.mock('../src/render/textures.js', () => ({ plasterTexture: () => ({}), roofTexture: () => ({}) }));
vi.mock('../src/render/road.js', () => ({ VERGE: 2.2 }));
const { planBuildings } = await import('../src/render/buildings.js');

const track = { length: 4000, step: 2, halfWidth: 7.5 };
const flat = (o = {}) => ({ seed: 5, height: () => 0, clampLateral: (i, lat) => lat, water: null, ...o });
const theme = { id: 'meadow', houses: 0.6 };

describe('Standorte der Gebäude', () => {
  it('stehen nie in der Fahrbahn oder ineinander', () => {
    const plan = planBuildings(track, theme, flat(), { segments: [] }, 3800);
    expect(plan.length).toBeGreaterThan(8);
    for (const a of plan) {
      expect(Math.abs(a.lat) - a.halfLat).toBeGreaterThan(track.halfWidth + 7);   // dahinter beginnen die Hindernisse
      for (const b of plan) if (a !== b) expect(Math.abs(a.s - b.s) >= a.halfS + b.halfS || Math.abs(a.lat - b.lat) >= a.halfLat + b.halfLat).toBe(true);
    }
  });
  it('Tankstellen liegen nie hinter einer Leitplanke', () => {
    const segments = [{ side: 1, s0: 0, s1: 4000 }];
    for (const b of planBuildings(track, theme, flat(), { segments }, 3800).filter((x) => x.kind === 'tanke')) expect(b.side).toBe(-1);
  });
  it('baut nicht an steilen Hängen', () => {
    expect(planBuildings(track, theme, flat({ height: (s, lat) => lat * 0.5 }), { segments: [] }, 3800)).toHaveLength(0);
  });
  it('ist bei gleicher Strecke immer gleich (wichtig für Onlinerennen)', () => {
    const a = planBuildings(track, theme, flat(), { segments: [] }, 3800), b = planBuildings(track, theme, flat(), { segments: [] }, 3800);
    expect(a).toEqual(b);
  });
});
