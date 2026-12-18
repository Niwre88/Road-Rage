// Detects what kind of device we run on, so the game can pick controls and graphics quality.
export function detectDevice(env = globalThis) {
  const nav = env.navigator || {};
  const ua = nav.userAgent || '';
  const touchPoints = nav.maxTouchPoints || 0;
  const coarse = typeof env.matchMedia === 'function' ? env.matchMedia('(pointer: coarse)').matches : false;
  const iPadDesktopUA = /Macintosh/.test(ua) && touchPoints > 1;
  const ios = /iPhone|iPad|iPod/.test(ua) || iPadDesktopUA;
  const android = /Android/.test(ua);
  const touch = touchPoints > 0 || coarse || 'ontouchstart' in (env.window || {});
  const mobile = ios || android || /Mobi/.test(ua) || (touch && coarse);
  const minSide = Math.min(env.innerWidth || 0, env.innerHeight || 0);
  const cores = nav.hardwareConcurrency || 4;
  let quality = 'high';
  if (mobile) quality = cores >= 8 && minSide >= 700 ? 'high' : 'medium';
  if (cores <= 2) quality = 'low';
  return { touch, mobile, ios, android, quality };
}
