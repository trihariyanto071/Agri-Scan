import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

const URL = process.env.SNAP_URL ?? 'http://localhost:5173';
const OUT = resolve(process.cwd(), 'snapshots-almanac');

await mkdir(OUT, { recursive: true });

const browser = await chromium.launch();

// Desktop: hero with marginalia hover, running-header on scroll
{
  const ctx = await browser.newContext({
    viewport: { width: 1280, height: 900 },
    reducedMotion: 'no-preference',
  });
  const page = await ctx.newPage();
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1700);

  // 1) Hero settled (period accent visible, no marginalia yet)
  await page.screenshot({ path: `${OUT}/desktop__hero-settled.png` });

  // 2) Hover the period to reveal marginalia
  const period = page.locator('h1 span').first();
  if (await period.count()) {
    await period.hover();
    await page.waitForTimeout(280);
    await page.screenshot({ path: `${OUT}/desktop__hero-marginalia-hover.png` });
  }

  // 3) Click cabai sample → see new ScanDemo head labels
  const chips = await page.locator('[role="radio"]').all();
  if (chips[0]) {
    await chips[0].click();
    await page.waitForTimeout(950);
    await page.screenshot({ path: `${OUT}/desktop__demo-new-head.png` });
  }

  // 4) Scroll to credibility — running header should reveal
  await page.evaluate(() => {
    const el = document.getElementById('metode');
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
  });
  await page.waitForTimeout(700);
  await page.screenshot({ path: `${OUT}/desktop__running-header-cara-membaca.png` });

  // 5) Scroll to footer
  await page.evaluate(() => {
    const el = document.getElementById('waitlist');
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
  });
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${OUT}/desktop__footer-dateline.png` });

  await ctx.close();
}

// Mobile: marginalia must be hidden, dateline must be in colophon
{
  const ctx = await browser.newContext({
    viewport: { width: 414, height: 896 },
    reducedMotion: 'no-preference',
  });
  const page = await ctx.newPage();
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1700);
  await page.screenshot({ path: `${OUT}/mobile__hero-settled.png` });

  await page.evaluate(() => {
    const el = document.getElementById('waitlist');
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
  });
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${OUT}/mobile__footer-dateline.png`, fullPage: false });

  await ctx.close();
}

await browser.close();
console.log(`Wrote ${OUT}`);
