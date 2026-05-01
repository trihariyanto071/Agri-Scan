import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

const URL = process.env.SNAP_URL ?? 'http://localhost:5173';
const OUT = resolve(process.cwd(), 'snapshots-expanded');

await mkdir(OUT, { recursive: true });

const browser = await chromium.launch();

const errors = [];

// Desktop full page
{
  const ctx = await browser.newContext({
    viewport: { width: 1280, height: 900 },
    reducedMotion: 'no-preference',
  });
  const page = await ctx.newPage();
  page.on('pageerror', (err) => errors.push(`page error: ${err.message}`));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(`console: ${m.text()}`);
  });

  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1700);

  // Full-page tour
  await page.screenshot({ path: `${OUT}/desktop__fullpage.png`, fullPage: true });

  // Hero settled
  await page.screenshot({ path: `${OUT}/desktop__hero.png` });

  // Click first sample
  const chips = await page.locator('[role="radio"]').all();
  if (chips[0]) {
    await chips[0].click();
    await page.waitForTimeout(1000);
    await page.screenshot({ path: `${OUT}/desktop__demo-cabai.png` });
  }
  // Click sample yang baru: kembang kol healthy (index 2 dari restructured samples)
  if (chips[2]) {
    await chips[2].click();
    await page.waitForTimeout(1000);
    await page.screenshot({ path: `${OUT}/desktop__demo-kembangkol.png` });
  }

  // Coverage catalog section
  await page.evaluate(() => {
    const el = document.getElementById('metode');
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
  });
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${OUT}/desktop__credibility.png` });

  await page.evaluate(() => {
    window.scrollBy(0, 500);
  });
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${OUT}/desktop__coverage-or-limits-1.png` });

  await page.evaluate(() => {
    window.scrollBy(0, 600);
  });
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${OUT}/desktop__coverage-or-limits-2.png` });

  await page.evaluate(() => {
    window.scrollBy(0, 600);
  });
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${OUT}/desktop__coverage-or-limits-3.png` });

  await ctx.close();
}

// Mobile full page
{
  const ctx = await browser.newContext({
    viewport: { width: 414, height: 896 },
    reducedMotion: 'no-preference',
  });
  const page = await ctx.newPage();
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1700);
  await page.screenshot({ path: `${OUT}/mobile__fullpage.png`, fullPage: true });
  await ctx.close();
}

await browser.close();
if (errors.length) console.log('Errors:\n' + errors.join('\n'));
else console.log('No errors.');
console.log(`Wrote ${OUT}`);
