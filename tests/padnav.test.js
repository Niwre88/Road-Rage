import { describe, it, expect } from 'vitest';
import { nearestInDirection } from '../src/input/padnav.js';

const R = (x, y, w = 100, h = 40) => ({ x, y, w, h });
describe('gamepad menu navigation', () => {
  const from = R(100, 100);
  const grid = [R(100, 160), R(220, 100), R(100, 40), R(-20, 100), R(230, 170)];
  it('moves to the nearest button in each direction', () => {
    expect(nearestInDirection(from, grid, 0, 1)).toBe(0);
    expect(nearestInDirection(from, grid, 1, 0)).toBe(1);
    expect(nearestInDirection(from, grid, 0, -1)).toBe(2);
    expect(nearestInDirection(from, grid, -1, 0)).toBe(3);
  });
  it('returns -1 when nothing lies that way', () => {
    expect(nearestInDirection(from, [R(100, 160)], 0, -1)).toBe(-1);
  });
  it('prefers a button in line over a closer diagonal one', () => {
    expect(nearestInDirection(from, [R(180, 150), R(100, 220)], 0, 1)).toBe(1);
  });
});
