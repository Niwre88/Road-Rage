import { describe, it, expect } from 'vitest';
import { createCarModel } from '../src/render/carModel.js';

describe('vehicle models', () => {
  for (const kind of ['car', 'hatch', 'van', 'pickup', 'truck']) {
    it(`builds a ${kind}`, () => {
      const m = createCarModel(kind, 0x2a5fa8);
      let verts = 0;
      m.traverse((o) => { if (o.isMesh) { expect(o.geometry).toBeTruthy(); verts += o.geometry.attributes.position.count; } });
      expect(verts).toBeGreaterThan(500);
    });
  }
});
