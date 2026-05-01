import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

const URL = process.env.SNAP_URL ?? 'http://localhost:5173';
const OUT = resolve(process.cwd(), 'snapshots');

const viewports = [
  { name: 'mobile-360',  width: 360,  height: 800 },
  { name: 'mobile-414',  width: 414,  height: 896 },
  { name: 'tablet-820',  width: 820,  height: 1180 },
  { name: 'desktop-1280',width: 1280, height: 900 },
  { name: 'desktop-1440',width: 1440, height: 1024 },
  { name: 'desktop-1920',width: 1920, height: 1080 },
];

await mkdir(OUT, { recursive: true });

const browser = await chromium.launch();
const consoleErrors = [];

for (const vp of viewports) {
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: 1,
    reducedMotion: 'no-preference',
  });
  const page = await context.newPage();
  page.on('console', (m) => {
    if (m.type() === 'error') {
      consoleErrors.push(`[${vp.name}] ${m.text()}`);
    }
  });
  page.on('pageerror', (err) => {
    consoleErrors.push(`[${vp.name}] page error: ${err.message}`);
  });

  await page.goto(URL, { waitUntil: 'networkidle' });

  // Hero entrance settled
  await page.waitForTimeout(1600);
  await page.screenshot({
    path: `${OUT}/${vp.name}__entrance-settled__fold.png`,
  });

  // Click cabai sample, capture result (post-loading)
  const chips = await page.locator('[role="radio"]').all();
  if (chips[0]) {
    await chips[0].click();
    await page.waitForTimeout(950);
    await page.screenshot({
      path: `${OUT}/${vp.name}__sample-cabai__fold.png`,
    });
    await page.screenshot({
      path: `${OUT}/${vp.name}__sample-cabai-full.png`,
      fullPage: true,
    });
  }

  // Scroll to credibility, allow reveal + count-up
  await page.evaluate(() => {
    const el = document.getElementById('metode');
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
  });
  await page.waitForTimeout(1300);
  await page.screenshot({
    path: `${OUT}/${vp.name}__credibility-revealed.png`,
  });

  // Scroll to footer
  await page.evaluate(() => {
    const el = document.getElementById('waitlist');
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
  });
  await page.waitForTimeout(900);
  await page.screenshot({
    path: `${OUT}/${vp.name}__footer-revealed.png`,
  });

  await context.close();
}

// Mid-flight entrance shot (desktop) — capture stagger in progress
{
  const context = await browser.newContext({
    viewport: { width: 1280, height: 900 },
    reducedMotion: 'no-preference',
  });
  const page = await context.newPage();
  await page.goto(URL, { waitUntil: 'commit' });
  await page.waitForTimeout(380); // mid stagger
  await page.screenshot({
    path: `${OUT}/desktop-1280__entrance-midflight.png`,
  });
  await page.waitForTimeout(220);
  await page.screenshot({
    path: `${OUT}/desktop-1280__entrance-late.png`,
  });
  await context.close();
}

// Reduced-motion test (mobile + desktop)
for (const vp of [viewports[0], viewports[3]]) {
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    reducedMotion: 'reduce',
  });
  const page = await context.newPage();
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);
  await page.screenshot({
    path: `${OUT}/${vp.name}__reduced-motion-idle__fold.png`,
  });
  const chips = await page.locator('[role="radio"]').all();
  if (chips[0]) await chips[0].click();
  await page.waitForTimeout(200);
  await page.screenshot({
    path: `${OUT}/${vp.name}__reduced-motion-result.png`,
    fullPage: true,
  });
  await context.close();
}

// Keyboard focus probe (desktop)
{
  const context = await browser.newContext({
    viewport: { width: 1280, height: 900 },
  });
  const page = await context.newPage();
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await page.screenshot({
    path: `${OUT}/desktop-1280__focus-tab6.png`,
  });
  await context.close();
}

await browser.close();

if (consoleErrors.length) {
  console.log('Console errors:\n' + consoleErrors.join('\n'));
} else {
  console.log('No console errors.');
}
console.log(`\nWrote ${OUT}`);
