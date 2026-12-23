// Smoke test: drives the real game in headless Chromium (desktop + phone), takes screenshots, fails on page errors.
// Usage: node scripts/smoke.cjs <baseUrl> <outDir>
const { chromium, devices } = require('playwright');
const [base = 'http://localhost:5173/', out = '.'] = process.argv.slice(2);
const args = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];

async function run(name, ctxOpts, steps) {
  const browser = await chromium.launch({ args });
  const ctx = await browser.newContext(ctxOpts);
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  await page.goto(base + (base.includes('?') ? '&' : '?') + 'quality=' + (process.env.Q || 'medium'));
  await page.waitForSelector('.menus.on .btn.primary', { timeout: 120000 });
  await steps(page, (f) => page.screenshot({ path: `${out}/${name}-${f}.png` }));
  await browser.close();
  console.log(name, errors.length ? 'ERRORS:\n' + errors.join('\n') : 'ok, no errors');
  return errors.length;
}

(async () => {
  let fails = 0;
  const jobs = [];   // the three devices run at the same time
  jobs.push(run('desktop', { viewport: { width: 1280, height: 720 } }, async (page, shot) => {
    await page.waitForTimeout(1500);
    await shot('1-title');
    await page.click('[data-action=race]');
    await shot('2-tracks');
    await page.click('[data-action=pick][data-arg=gruenland]');
    await page.waitForFunction(() => window.__game && window.__game.race && window.__game.race.countdown <= 0, null, { timeout: 120000 });
    await page.keyboard.down('KeyW');
    for (let i = 0; i < 6; i++) { await page.keyboard.press(i % 2 ? 'ArrowLeft' : 'ArrowRight'); await page.waitForTimeout(500); }
    await shot('3-race');
    await page.keyboard.press('KeyC');
    await page.waitForTimeout(800);
    await shot('4-cockpit');
    await page.keyboard.press('KeyC');
    await page.keyboard.press('KeyP');
    await page.waitForTimeout(300);
    await shot('5-pause');
    await page.click('[data-action=resume]');
    // jump to the finish to see the result screen
    await page.evaluate(() => { const r = window.__game.race; r.player.s = r.finishS - 30; });
    await page.waitForSelector('.results', { timeout: 60000 });
    await page.waitForTimeout(500);
    await shot('6-results');
    await page.click('[data-action=continue]');
    await page.click('[data-action=back]');
    await page.click('[data-action=garage]');
    await shot('7-garage');
    const prog = await page.evaluate(() => localStorage.getItem('road-rage-save'));
    console.log('save:', prog && prog.slice(0, 160));
  }));
  jobs.push(run('iphone', { ...devices['iPhone 13 landscape'] }, async (page, shot) => {
    await page.waitForTimeout(1500);
    await shot('1-title');
    await page.tap('[data-action=race]');
    await page.tap('[data-action=pick][data-arg=kueste]');
    await page.waitForFunction(() => window.__game && window.__game.race && window.__game.race.countdown <= 0, null, { timeout: 120000 });
    const visible = await page.isVisible('.touch-ui.active .tc-gas');
    console.log('touch controls visible:', visible);
    if (!visible) fails++;
    await page.waitForTimeout(4000);
    await shot('2-race');
  }));
  jobs.push(run('desktop-notouch', { viewport: { width: 1024, height: 640 } }, async (page) => {
    await page.click('[data-action=race]');
    await page.click('[data-action=pick][data-arg=canyon]');
    await page.waitForFunction(() => window.__game && window.__game.race && window.__game.race.countdown <= 0, null, { timeout: 120000 });
    const visible = await page.isVisible('.touch-ui.active');
    console.log('touch controls hidden on desktop:', !visible);
    if (visible) fails++;
  }));
  for (const n of await Promise.all(jobs)) fails += n;
  process.exit(fails ? 1 : 0);
})();
