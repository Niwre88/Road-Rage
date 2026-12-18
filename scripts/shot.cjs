// Usage: node scripts/shot.mjs <url> <out.png> [w h] [mobile]
const { chromium } = require('playwright');
(async () => {
const [url, out, w = '1280', h = '720', mobile] = process.argv.slice(2);
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1, isMobile: !!mobile, hasTouch: !!mobile });
const errors = [];
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(m.type() + ': ' + m.text()); });
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
await page.goto(url);
await page.waitForFunction(() => (window.__frames || 0) > 20, null, { timeout: 120000 }).catch((e) => errors.push('timeout ' + e.message));
await page.waitForTimeout(+(process.env.WAIT || 1500));
await page.screenshot({ path: out });
const frames = await page.evaluate(() => window.__frames);
console.log('frames', frames, '\n' + errors.slice(0, 15).join('\n'));
await browser.close();
})();
