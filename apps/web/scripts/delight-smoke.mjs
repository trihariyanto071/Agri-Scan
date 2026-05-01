import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

const URL = process.env.SNAP_URL ?? 'http://localhost:5173';
const OUT = resolve(process.cwd(), 'snapshots/delight');

await mkdir(OUT, { recursive: true });

const browser = await chromium.launch();
const errors = [];
const consoleLogs = [];

const context = await browser.newContext({
  viewport: { width: 1440, height: 1024 },
  deviceScaleFactor: 1,
  reducedMotion: 'no-preference',
});
const page = await context.newPage();
page.on('console', (m) => {
  if (m.type() === 'error') errors.push(`console error: ${m.text()}`);
  else consoleLogs.push(`${m.type()}: ${m.text()}`);
});
page.on('pageerror', (err) => errors.push(`page error: ${err.message}`));

await page.goto(URL, { waitUntil: 'networkidle' });
await page.waitForTimeout(1600);

// 1. Console colophon should have logged on mount.
const colophonLogged = consoleLogs.some((l) => l.includes('Almanak') || l.includes('Agri-Scan'));
console.log('[1] console colophon logged:', colophonLogged);

// 2. Hero period marginalia: hover the period wrap, verify margin note opacity transitions from 0 to 1.
// The CSS module class names are hashed, so target by structure: periodWrap is the
// only direct <span> child of the headline; marginNote is its 2nd child.
const noteOpacityBefore = await page.evaluate(() => {
  const head = document.getElementById('hero-headline');
  if (!head) return null;
  const wrap = head.querySelector(':scope > span');
  if (!wrap) return null;
  const note = wrap.children[1];
  if (!note) return null;
  return getComputedStyle(note).opacity;
});
console.log('[2a] margin note opacity at rest:', noteOpacityBefore);

const wrapBox = await page.evaluate(() => {
  const head = document.getElementById('hero-headline');
  if (!head) return null;
  const wrap = head.querySelector(':scope > span');
  if (!wrap) return null;
  const rect = wrap.getBoundingClientRect();
  return { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 };
});
if (wrapBox) {
  await page.mouse.move(wrapBox.x, wrapBox.y);
  await page.waitForTimeout(420);
}

const noteOpacityHover = await page.evaluate(() => {
  const head = document.getElementById('hero-headline');
  if (!head) return null;
  const wrap = head.querySelector(':scope > span');
  if (!wrap) return null;
  const note = wrap.children[1];
  if (!note) return null;
  return getComputedStyle(note).opacity;
});
console.log('[2b] margin note opacity on hover:', noteOpacityHover);

await page.screenshot({ path: `${OUT}/01-period-marginalia-hover.png`, fullPage: false });

// 3. Running header should be hidden on hero, shown when scrolled to credibility.
const runningHidden = await page.evaluate(() => {
  const el = document.querySelector('header > div:nth-child(2)');
  return el ? getComputedStyle(el).opacity : null;
});
console.log('[3a] running header at top (should be ~0):', runningHidden);

await page.evaluate(() => {
  const el = document.getElementById('metode');
  if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
});
await page.waitForTimeout(600);

const runningShown = await page.evaluate(() => {
  const el = document.querySelector('header > div:nth-child(2)');
  if (!el) return null;
  return {
    opacity: getComputedStyle(el).opacity,
    text: el.textContent?.trim(),
  };
});
console.log('[3b] running header at metode:', runningShown);

await page.screenshot({ path: `${OUT}/02-running-header-metode.png`, fullPage: false });

// Scroll to waitlist
await page.evaluate(() => {
  const el = document.getElementById('waitlist');
  if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
});
await page.waitForTimeout(600);

const runningWaitlist = await page.evaluate(() => {
  const el = document.querySelector('header > div:nth-child(2)');
  if (!el) return null;
  return el.textContent?.trim();
});
console.log('[3c] running header at waitlist:', runningWaitlist);

await page.screenshot({ path: `${OUT}/03-running-header-waitlist.png`, fullPage: false });

// 4. Ink stamp: scroll back, click chip, wait for result, screenshot.
await page.evaluate(() => window.scrollTo({ top: 0 }));
await page.waitForTimeout(300);

const chips = await page.locator('[role="radio"]').all();
if (chips[1]) {
  await chips[1].click(); // pick padi (or whatever index 1 is)
  await page.waitForTimeout(1100); // result settles + stamp drops
}
const stampVisible = await page.evaluate(() => {
  const stamp = document.querySelector('[aria-hidden="true"][class*="stamp"]');
  if (!stamp) return false;
  const cs = getComputedStyle(stamp);
  return cs.opacity !== '0' && cs.display !== 'none';
});
console.log('[4] ink stamp visible after result:', stampVisible);

await page.screenshot({ path: `${OUT}/04-ink-stamp-on-result.png`, fullPage: false });

// 5. Footer dateline: scroll to footer, capture.
await page.evaluate(() => {
  const el = document.getElementById('waitlist');
  if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
});
await page.waitForTimeout(600);
await page.screenshot({ path: `${OUT}/05-footer-dateline.png`, fullPage: true });

await context.close();
await browser.close();

console.log('\n— summary —');
console.log('errors:', errors.length === 0 ? 'none' : errors);
console.log('output dir:', OUT);
