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
    grass: [0x6f8f42, 0x86a050, 0x5d7c38], far: 0x7a9260, verge: 0xcbb98d, hills: 55, hillScale: 1 / 220,
    mountains: [0x8aa0b0, 0xa8bccb], clouds: 0.35, trees: ['palm', 'pine', 'bush'], treeDensity: 0.7,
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
    mountains: [0x5d7389, 0x7f94a6], clouds: 0.6, trees: ['pine', 'pine', 'fir', 'oak'], treeDensity: 1.7,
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
};
for (const [id, t] of Object.entries(THEMES)) t.id = id;
export const themeOf = (id) => THEMES[id] || THEMES.meadow;
