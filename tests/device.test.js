import { describe, it, expect } from 'vitest';
import { detectDevice } from '../src/core/device.js';

const mm = (coarse) => (q) => ({ matches: q.includes('coarse') ? coarse : !coarse });

describe('detectDevice', () => {
  it('detects iPhone', () => {
    const d = detectDevice({
      navigator: { userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 CriOS/130.0 Mobile/15E148 Safari/604.1', maxTouchPoints: 5 },
      matchMedia: mm(true), innerWidth: 852, innerHeight: 393,
    });
    expect(d).toMatchObject({ touch: true, mobile: true, ios: true, quality: 'medium' });
  });
  it('detects desktop', () => {
    const d = detectDevice({
      navigator: { userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/130.0 Safari/537.36', maxTouchPoints: 0, hardwareConcurrency: 8 },
      matchMedia: mm(false), innerWidth: 1920, innerHeight: 1080,
    });
    expect(d).toMatchObject({ touch: false, mobile: false, ios: false, quality: 'high' });
  });
  it('detects Android', () => {
    const d = detectDevice({
      navigator: { userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) Chrome/130.0 Mobile Safari/537.36', maxTouchPoints: 5 },
      matchMedia: mm(true), innerWidth: 915, innerHeight: 412,
    });
    expect(d).toMatchObject({ touch: true, mobile: true, ios: false });
  });
  it('treats iPad (desktop UA with touch) as touch device', () => {
    const d = detectDevice({
      navigator: { userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Safari/605.1.15', maxTouchPoints: 5, platform: 'MacIntel' },
      matchMedia: mm(true), innerWidth: 1180, innerHeight: 820,
    });
    expect(d).toMatchObject({ touch: true, ios: true });
  });
});
