import { chromium } from 'playwright-core';

export const URL_BASE = 'http://127.0.0.1:3056';
const OUT = new URL('../docs/en/images/', import.meta.url).pathname;
// The headless shell of Playwright shows its own controls (file and date fields) in English on every system.
// Install it with: npx playwright-core install chromium-headless-shell, or point RF_BROWSER at another build.
const browser = await chromium.launch({ executablePath: process.env.RF_BROWSER || undefined, args: ['--lang=en-US'] });

export const open = async (width, height, { mobile = false, user = 'emma' } = {}) => {
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, locale: 'en-US', timezoneId: 'Europe/Prague', colorScheme: 'light', isMobile: mobile, hasTouch: mobile });
  const page = await context.newPage();
  page.setDefaultTimeout(6000);
  page.on('pageerror', (e) => console.log('JS ERROR', e.message));
  page.on('response', (r) => { if (r.status() >= 400) console.log(r.status(), r.url()); });
  if (user) {
    await page.goto(`${URL_BASE}/login`);
    await page.fill('#username', user);
    await page.fill('#password', 'demo-demo-1');
    await page.click('#login-submit');
    await page.waitForLoadState('networkidle');
    await page.evaluate(() => localStorage.setItem('redmine-sidebar-state', 'hidden'));
  }
  return page;
};

export const go = async (page, path) => {
  await page.goto(URL_BASE + path, { waitUntil: 'networkidle' });
  const open = await page.evaluate(() => {
    const main = document.querySelector('#main');
    return main && !main.classList.contains('collapsedsidebar') && !main.classList.contains('nosidebar') && !!document.querySelector('#sidebar-switch-button');
  });
  if (open && await page.locator('#sidebar-switch-button').isVisible()) await page.click('#sidebar-switch-button');
  await page.waitForTimeout(500);
};

// Crops to the union of the selectors, with a margin.
export const shot = async (page, name, { crop, pad = 16, blur = true, full = false, maxHeight, keepMouse = false, below = 0 } = {}) => {
  if (blur) await page.evaluate(() => document.activeElement && document.activeElement.blur());
  if (!keepMouse) await page.mouse.move(2, 2);
  await page.waitForTimeout(350);
  const options = { path: `${OUT}${name}.png`, fullPage: full || !!crop };
  if (crop) {
    const box = await page.evaluate((list) => {
      const r = list.flatMap((s) => [...document.querySelectorAll(s)]).map((e) => e.getBoundingClientRect()).filter((b) => b.width && b.height);
      if (!r.length) return null;
      const x = Math.min(...r.map((b) => b.left)), y = Math.min(...r.map((b) => b.top));
      return { x: x + scrollX, y: y + scrollY, width: Math.max(...r.map((b) => b.right)) - x, height: Math.max(...r.map((b) => b.bottom)) - y };
    }, [].concat(crop));
    if (!box) throw new Error(`nothing to crop for ${name}`);
    const x = Math.max(0, box.x - pad), y = Math.max(0, box.y - pad);
    options.clip = { x, y, width: Math.min(box.width + (box.x - x) + pad, page.viewportSize().width - x), height: Math.min(box.height + (box.y - y) + pad + below, maxHeight || 1e6) };
  }
  await page.screenshot(options);
  console.log('ok', name);
};

export const step = async (name, fn) => {
  try { await fn(); } catch (e) { console.log('FAIL', name, String(e.message).split('\n').slice(0, 3).join(' | ')); }
};
export const close = () => browser.close();
export const LIST = '/projects/website-relaunch/issues?set_filter=1&c[]=status&c[]=priority&c[]=subject&c[]=assigned_to&c[]=due_date&c[]=done_ratio&sort=id&f[]=status_id&op[status_id]=*&f[]=subproject_id&op[subproject_id]=!*';
