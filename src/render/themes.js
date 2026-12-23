// Visual look of each track.
export const THEMES = {
  meadow: {
    skyTop: 0x2f6fd0, skyHorizon: 0xbfdcf5, fog: 0xc4dbee, fogNear: 120, fogFar: 1100,
    sun: { color: 0xfff1d6, intensity: 3.0, dir: [-0.45, 0.75, -0.5] }, hemi: [0xcfe6ff, 0x5c7a3a, 1.1],
    grass: [0x557f2e, 0x6a8f38, 0x456d26], far: 0x5f7f45, verge: 0x8d7f63, hills: 40, hillScale: 1 / 260,
    mountains: [0x7d93a8, 0x9fb2c4], clouds: 0.55, trees: ['oak', 'oak', 'poplar', 'bush'], treeDensity: 1.0,
    houses: 0.6, fences: 0.5, rails: 0.35, poles: 0.5, rocks: 0.1, crops: 0.35, water: null, sunDisk: 1,
    grade: { saturation: 1.02, contrast: 1.08 },
  },
  coast: {
    skyTop: 0x1c64c8, skyHorizon: 0xcfe7f7, fog: 0xd2e6f2, fogNear: 150, fogFar: 1300,
    sun: { color: 0xfff4e0, intensity: 3.2, dir: [0.5, 0.7, -0.45] }, hemi: [0xd6ecff, 0x6f8a50, 1.15],
    grass: [0x6f8f42, 0x86a050, 0x5d7c38], tufts: [0xa89a50, 0xb4a458, 0x968c46, 0xbca660], far: 0x7a9260, verge: 0xcbb98d, hills: 55, hillScale: 1 / 220,
    mountains: [0x74889c, 0x768f70], clouds: 0.35, trees: ['palm', 'pine', 'bush'], treeDensity: 0.7,
    houses: 0.45, fences: 0.2, rails: 0.75, poles: 0.3, rocks: 0.35, crops: 0, water: { side: -1, color: 0x1a5f86, level: -14 }, sunDisk: 1,
    grade: { saturation: 1.05, contrast: 1.06 },
  },
  desert: {
    skyTop: 0x3d7fd6, skyHorizon: 0xf3dcc0, fog: 0xecd6b8, fogNear: 160, fogFar: 1500,
    sun: { color: 0xffe2b8, intensity: 3.4, dir: [0.35, 0.8, -0.4] }, hemi: [0xffe9cc, 0xa86a3c, 1.1],
    grass: [0xc98a52, 0xd9a066, 0xb87444], far: 0xc78c5a, verge: 0xd8b07a, hills: 70, hillScale: 1 / 300,
    mountains: [0xb0643c, 0xd08a5c], clouds: 0.15, trees: ['cactus', 'cactus', 'shrub', 'rock'], treeDensity: 0.45,
    houses: 0.15, fences: 0.15, rails: 0.25, poles: 0.4, rocks: 0.8, crops: 0, water: null, sunDisk: 1, mesas: true,
    grade: { saturation: 1.0, contrast: 1.1, gain: [1.04, 1.0, 0.95] },
  },
  forest: {
    skyTop: 0x3a70b8, skyHorizon: 0xc8d8e4, fog: 0xb4c7d3, fogNear: 90, fogFar: 900,
    sun: { color: 0xfff0dc, intensity: 2.7, dir: [-0.3, 0.8, -0.55] }, hemi: [0xc4d8ea, 0x3d5a2c, 1.0],
    grass: [0x456b2a, 0x557a32, 0x385a22], far: 0x3f6034, verge: 0x7a6a52, hills: 95, hillScale: 1 / 200,
    mountains: [0x5d7389, 0x7f94a6], clouds: 0.6, trees: ['pine', 'pine', 'fir', 'oak', 'birch'], treeDensity: 1.7,
    houses: 0.25, fences: 0.15, rails: 0.7, poles: 0.3, rocks: 0.4, crops: 0, water: null, sunDisk: 1, snowCaps: true,
    grade: { saturation: 0.98, contrast: 1.1, lift: [0.0, 0.012, 0.025] },
  },
  dusk: {
    skyTop: 0x253a78, skyHorizon: 0xff9a52, fog: 0xd98b62, fogNear: 110, fogFar: 1000,
    sun: { color: 0xffb070, intensity: 2.4, dir: [0.1, 0.22, -1.0] }, hemi: [0xffc6a0, 0x4a4030, 0.9],
    grass: [0x76802e, 0x8f8f3a, 0x626c28], far: 0x7f7444, verge: 0x8a6e50, hills: 35, hillScale: 1 / 280,
    mountains: [0x6a4a6a, 0x9a5e6a], clouds: 0.5, trees: ['oak', 'poplar', 'bush'], treeDensity: 0.8,
    houses: 0.6, fences: 0.6, rails: 0.3, poles: 0.7, rocks: 0.1, crops: 0.6, water: null, sunDisk: 1.4, lights: true,
    grade: { saturation: 1.08, contrast: 1.08, gain: [1.05, 0.98, 0.92], bloom: 0.45 },
  },
  city: {
    skyTop: 0x3468b8, skyHorizon: 0xc9d5df, fog: 0xbcc6cf, fogNear: 90, fogFar: 900,
    sun: { color: 0xfff0dc, intensity: 2.8, dir: [0.4, 0.62, -0.55] }, hemi: [0xd0dcea, 0x505a50, 1.05],
    grass: [0x5a7a3a, 0x66843f, 0x4d6c32], far: 0x5c6650, verge: 0x8b8b86, hills: 12, hillScale: 1 / 300,
    mountains: [0x8494a6, 0xa2b0c0], clouds: 0.45, trees: ['poplar', 'bush', 'oak'], treeDensity: 0.35,
    houses: 0.15, fences: 0.1, rails: 0.4, poles: 0.2, rocks: 0, crops: 0, water: null, sunDisk: 1,
    city: true, lights: true,
    grade: { saturation: 1.0, contrast: 1.1, gain: [1.0, 1.0, 1.02] },
  },
  snow: {
    skyTop: 0x4a7fc8, skyHorizon: 0xdce8f2, fog: 0xd8e2ea, fogNear: 110, fogFar: 1000,
    sun: { color: 0xfff6ea, intensity: 2.6, dir: [-0.5, 0.45, -0.6] }, hemi: [0xe6f0ff, 0x8a96a6, 1.25],
    grass: [0xe9eef4, 0xdde5ee, 0xf3f6fa], far: 0xd5dee8, verge: 0xb9bcbf, hills: 110, hillScale: 1 / 190,
    mountains: [0xb9c8d8, 0xdfe8f0], clouds: 0.5, trees: ['fir', 'fir', 'pine'], treeDensity: 1.2,
    houses: 0.12, fences: 0.1, rails: 0.8, poles: 0.3, rocks: 0.3, crops: 0, water: null, sunDisk: 1, snowCaps: true,
    snow: true, snowTrees: true,
    exposure: 0.92,
    grade: { saturation: 0.95, contrast: 1.08, gain: [0.97, 1.0, 1.04], lift: [0.0, 0.008, 0.02] },
  },
  autobahn: {
    skyTop: 0x2c6ad0, skyHorizon: 0xc4dcf2, fog: 0xc8dbea, fogNear: 160, fogFar: 1400,
    sun: { color: 0xfff1d6, intensity: 3.1, dir: [0.3, 0.7, -0.6] }, hemi: [0xcfe6ff, 0x5f7a40, 1.1],
    grass: [0x638a34, 0x76973e, 0x547a2c], far: 0x6a8a4c, verge: 0x8f8a7c, hills: 25, hillScale: 1 / 320,
    mountains: [0x7d93a8, 0x9fb2c4], clouds: 0.4, trees: ['poplar', 'oak', 'birch', 'bush'], treeDensity: 0.6,
    houses: 0.12, fences: 0.3, rails: 1.0, poles: 0.4, rocks: 0, crops: 0.5, water: null, sunDisk: 1,
    gantries: true,
    grade: { saturation: 1.04, contrast: 1.08 },
  },
};
for (const [id, t] of Object.entries(THEMES)) t.id = id;
export const themeOf = (id) => THEMES[id] || THEMES.meadow;

// A track theme re-lit for the race's weather / time of day.
const mix = (a, b, t) => {
  const ar = (a >> 16) & 255, ag = (a >> 8) & 255, ab = a & 255;
  const br = (b >> 16) & 255, bg = (b >> 8) & 255, bb = b & 255;
  return (Math.round(ar + (br - ar) * t) << 16) | (Math.round(ag + (bg - ag) * t) << 8) | Math.round(ab + (bb - ab) * t);
};
export function weatherTheme(base, weather) {
  const t = { ...base, sun: { ...base.sun }, grade: { ...(base.grade || {}) }, weather };
  t.stars = 0; t.moon = 0; t.cloudTint = 0xfcfbf8; t.wet = 0; t.night = false;
  t.snowfall = base.snow ? 0.6 : 0;
  if (base.snow && (weather === 'rain' || weather === 'storm')) {
    // no rain up here: a snow storm with low visibility
    t.skyTop = 0x7f8c99; t.skyHorizon = 0xc9d1d8; t.fog = 0xc5ccd3; t.fogNear = 15; t.fogFar = 320;
    t.clouds = 1.15; t.sunDisk = 0; t.cloudTint = 0xd5dbe0; t.sun.intensity = base.sun.intensity * 0.4;
    t.snowfall = 1.6;
    if (weather === 'rain') return t;
  }
  if (!base.snow && (weather === 'rain' || weather === 'storm')) {
    t.skyTop = 0x55606b; t.skyHorizon = 0x9aa3ab; t.fog = 0x8d979f;
    t.fogNear = 30; t.fogFar = 560; t.clouds = 1.15; t.sunDisk = 0; t.cloudTint = 0xa9b0b7;
    t.sun.intensity = base.sun.intensity * 0.32; t.sun.color = 0xdfe6ee;
    t.hemi = [0xb8c4cf, mix(base.hemi[1], 0x333a33, 0.5), 1.2];
    t.mountains = base.mountains.map((c) => mix(c, 0x8d979f, 0.55));
    t.grade = { ...t.grade, saturation: 0.82, contrast: 1.06, gain: [0.97, 1.0, 1.03], bloom: 0.25 };
    t.exposure = 1.05;
    t.wet = 1;
  }
  if (weather === 'fog') {
    t.skyTop = mix(base.skyTop, 0xc8d0d6, 0.7); t.skyHorizon = 0xd4dade; t.fog = 0xc4ccd1;
    t.fogNear = 4; t.fogFar = 230; t.clouds = 0.9; t.sunDisk = 0.35; t.cloudTint = 0xe6e9ec;
    t.sun.intensity = base.sun.intensity * 0.5;
    t.hemi = [0xdfe6ea, mix(base.hemi[1], 0x6a7066, 0.4), 1.35];
    t.grade = { ...t.grade, saturation: 0.86, contrast: 1.02, bloom: 0.35 };
    t.fogDense = true;
  }
  if (weather === 'night' || weather === 'storm') {
    const storm = weather === 'storm';
    t.night = true;
    t.skyTop = storm ? 0x05070b : 0x020611; t.skyHorizon = storm ? 0x161b22 : 0x0e1c33; t.fog = storm ? 0x0b0f14 : 0x0a1424;
    t.fogNear = storm ? 20 : 40; t.fogFar = storm ? 380 : 620;
    t.clouds = storm ? 1.1 : 0.3; t.cloudTint = storm ? 0x1c2128 : 0x26324a;
    t.sunDisk = 0; t.stars = storm ? 0 : 1; t.moon = storm ? 0 : 1;
    t.sun = { color: 0x8fa8dc, intensity: storm ? 0.12 : 0.42, dir: [-0.35, 0.62, -0.7] };
    t.hemi = [storm ? 0x30384a : 0x3a4f7a, 0x0b0d10, storm ? 0.4 : 0.5];
    t.mountains = base.mountains.map((c) => mix(c, 0x0b1220, 0.82));
    t.far = mix(base.far, 0x05080c, 0.75);
    t.grade = { ...t.grade, saturation: 0.9, contrast: 1.12, gain: [0.95, 0.99, 1.08], lift: [0, 0.004, 0.014], bloom: 0.75 };
    t.exposure = 1.18;
    t.lights = true;
  }
  return t;
}
