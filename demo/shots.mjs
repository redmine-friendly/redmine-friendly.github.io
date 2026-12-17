// Takes every screenshot of the documentation from a freshly seeded instance.
// Usage: node shots.mjs [group ...]   groups: admin theme support checklists my-work recurring
import { open, go, shot, step, close, LIST, URL_BASE } from './lib.mjs';

const wanted = process.argv.slice(2);
const group = async (name, fn) => { if (!wanted.length || wanted.includes(name)) { console.log(`# ${name}`); await fn(); } };
const wait = (p, ms) => p.waitForTimeout(ms);

await group('admin', async () => {
  const p = await open(1280, 860, { user: 'admin' });
  await step('plugins', async () => { await go(p, '/admin/plugins'); await shot(p, 'admin-plugins', { crop: '#content table.plugins' }); });
  await step('display', async () => { await go(p, '/settings?tab=display'); await shot(p, 'admin-theme-select', { crop: ['#tab-content-display'], maxHeight: 420 }); });
  await step('permissions', async () => {
    await go(p, '/roles/3/edit');
    await p.evaluate(() => { const f = [...document.querySelectorAll('fieldset')].find((x) => x.querySelector('input[value="view_friendly_checklists"]')); f.id = 'crop-me'; });
    await shot(p, 'checklists-permissions', { crop: '#crop-me' });
  });
  for (const [name, plugin] of [['support-settings', 'redmine_friendly_support'], ['checklists-settings', 'redmine_friendly_checklists'], ['my-work-settings', 'redmine_friendly_my_work'], ['recurring-settings', 'redmine_friendly_recurring_tasks']]) {
    await step(name, async () => { await go(p, `/settings/plugin/${plugin}`); await shot(p, name, { crop: ['#content h2', '#content form'] }); });
  }
  await step('administration', async () => { await go(p, '/admin'); await shot(p, 'theme-administration'); });
});

await group('theme', async () => {
  const p = await open(1280, 800);
  await step('list', async () => { await go(p, LIST); await shot(p, 'theme-issue-list'); });
  await step('filters', async () => { await go(p, LIST); await p.getByRole('button', { name: /Filters and options/ }).first().click(); await wait(p, 500); await shot(p, 'theme-filters'); });
  await step('slim', async () => { await go(p, LIST); await p.locator('.rf-slim-toggle').first().click(); await p.mouse.move(800, 780); await wait(p, 500); await shot(p, 'theme-sidebar-slim', { keepMouse: true }); await p.evaluate(() => { for (const k of Object.keys(localStorage)) if (/^rf/.test(k)) localStorage.removeItem(k); }); });
  await p.setViewportSize({ width: 1280, height: 960 });
  for (const [name, path] of [['theme-issue-form', '/projects/website-relaunch/issues/new'], ['theme-my-page', '/my/page'], ['theme-projects', '/projects'], ['theme-project-overview', '/projects/website-relaunch'], ['theme-calendar', '/projects/website-relaunch/issues/calendar'], ['theme-gantt', '/projects/website-relaunch/issues/gantt'], ['theme-search', '/search?q=book&issues=1&projects=1&titles_only=']]) {
    await step(name, async () => { await go(p, path); await shot(p, name); });
  }
  const w = await open(1480, 1000);
  await step('detail', async () => { await go(w, '/issues/1'); await shot(w, 'theme-issue-detail'); });
  const l = await open(1280, 720, { user: null });
  await step('login', async () => { await go(l, '/login'); await shot(l, 'theme-login'); });
  const m = await open(390, 800, { mobile: true });
  for (const [name, path] of [['theme-phone-list', LIST], ['theme-phone-detail', '/issues/1'], ['theme-phone-calendar', '/projects/website-relaunch/issues/calendar']]) await step(name, async () => { await go(m, path); await shot(m, name); });
});

await group('support', async () => {
  const p = await open(1280, 800);
  await step('popup', async () => {
    await go(p, LIST); await p.locator('a.rf-new-issue:visible').click(); await wait(p, 1000);
    const modal = p.locator('.rf-qi-modal');
    await modal.locator('input[type=text]').first().fill('Add a map to the contact page');
    await modal.locator('textarea').first().fill('Visitors ask how to find us. A small map with the parking places would help.');
    await shot(p, 'support-quick-issue-popup');
  });
  await step('inline row', async () => { await go(p, LIST); await p.locator('input[placeholder^="Add task"]').first().pressSequentially('Add a map to the contact page'); await shot(p, 'support-inline-add-row', { blur: false }); });
  await step('panel', async () => { await go(p, LIST); await p.click('tr#issue-1 td.subject a'); await wait(p, 1500); await shot(p, 'support-issue-panel'); });
  await step('inline edit', async () => { await go(p, LIST); await p.dblclick('tr#issue-4 td.status'); await wait(p, 900); await shot(p, 'support-inline-editing', { blur: false }); });
  await step('search', async () => { await go(p, LIST); await p.locator('#q').pressSequentially('book', { delay: 60 }); await wait(p, 1500); await shot(p, 'support-live-search', { blur: false }); });
  await step('context', async () => { await go(p, LIST); await p.click('tr#issue-3 td.due_date', { button: 'right' }); await wait(p, 900); await shot(p, 'support-pin-context-menu', { blur: false }); });
  await step('comment', async () => {
    await go(p, '/issues/1'); await p.locator('.rfs-qc-collapsed, #rfs-quick-comment').first().click(); await wait(p, 700);
    await p.keyboard.type('Tested on a small phone, the calendar step works well.'); await wait(p, 300);
    await shot(p, 'support-quick-comment', { crop: ['#rfs-quick-comment', '#history'], maxHeight: 460, blur: false });
  });
  await step('overview', async () => {
    await p.setViewportSize({ width: 1280, height: 900 }); await go(p, '/projects/website-relaunch');
    await p.locator('text=/Web team \\(/').first().click().catch(() => {}); await wait(p, 400); await shot(p, 'support-project-overview');
  });
  await step('calendar', async () => { await p.setViewportSize({ width: 1280, height: 960 }); await go(p, '/projects/website-relaunch/issues/calendar'); await shot(p, 'support-calendar'); });
  await step('blocks', async () => { await p.setViewportSize({ width: 1280, height: 1060 }); await go(p, '/my/page'); await shot(p, 'support-my-page'); });
  const w = await open(1480, 960);
  await step('layout', async () => { await go(w, '/issues/1'); await shot(w, 'support-issue-layout'); });
});

await group('checklists', async () => {
  const p = await open(1280, 900);
  await step('block', async () => { await go(p, '/issues/1'); await shot(p, 'checklists-issue', { crop: '#friendly-checklist' }); });
  await step('assignee', async () => { await p.setViewportSize({ width: 1480, height: 900 }); await go(p, '/issues/1'); const row = p.locator('.fcl-row', { hasText: 'Add a link to the home page' }); await row.hover(); await row.locator('.fcl-assign').click(); await wait(p, 600); await shot(p, 'checklists-assign', { crop: '#friendly-checklist', below: 190, blur: false, keepMouse: true }); await p.setViewportSize({ width: 1280, height: 900 }); });
  await step('paste', async () => { await go(p, '/issues/10'); await p.locator('.fcl-add').fill('# Before the festival\nCall the food stalls\nCheck the power sockets\nSend the map of the area\n# On the day\nShow them the places'); await wait(p, 300); await shot(p, 'checklists-paste', { crop: '#friendly-checklist', blur: false }); });
  await step('column', async () => { await go(p, '/issues?set_filter=1&c[]=status&c[]=priority&c[]=subject&c[]=assigned_to&c[]=due_date&c[]=friendly_checklist&f[]=status_id&op[status_id]=o&sort=id'); await shot(p, 'checklists-column'); });
  await step('history', async () => { await go(p, '/issues/1?tab=history'); await p.locator('text=/Show change history/').first().click().catch(() => {}); await wait(p, 500); await shot(p, 'checklists-history', { crop: '#history' }); });
});

await group('my-work', async () => {
  const p = await open(1280, 900);
  const w = await open(1480, 900);
  await step('today', async () => { await go(p, '/my-work'); await p.locator('.mw-section--overdue .mw-section-toggle').first().click(); await wait(p, 300); await shot(p, 'my-work-today'); });
  await step('quick add', async () => { await go(p, '/my-work'); await p.locator('.mw-qa-input').first().click(); await p.keyboard.type('Order name badges'); await wait(p, 300); await shot(p, 'my-work-quick-add', { crop: '.mw-quick-add', pad: 20, blur: false }); });
  await step('week', async () => { await go(p, '/my-work/week'); await p.locator('button.mw-layout-btn', { hasText: 'List' }).click(); await p.waitForLoadState('networkidle'); await wait(p, 500); await shot(p, 'my-work-week-list'); });
  await step('board', async () => { await go(w, '/my-work/week'); await w.locator('button.mw-layout-btn', { hasText: 'Board' }).click(); await w.waitForLoadState('networkidle'); await wait(w, 500); await go(w, '/my-work/week'); await shot(w, 'my-work-week-board'); });
  for (const v of ['inbox', 'waiting', 'all', 'done']) await step(v, async () => { await go(p, `/my-work/${v}`); await shot(p, `my-work-${v}`); });
  await step('panel', async () => { await go(p, '/my-work'); await p.locator('#mw-task-1 .mw-title').click(); await wait(p, 900); await shot(p, 'my-work-task-panel'); });
  await step('convert', async () => { await go(p, '/my-work'); await p.locator('#mw-task-2').hover(); await p.locator('#mw-task-2 .mw-act--convert').click(); await wait(p, 900); await shot(p, 'my-work-convert'); });
  await step('search', async () => { await go(p, '/my-work'); await p.locator('.mw-search-input').pressSequentially('book', { delay: 60 }); await wait(p, 1000); await shot(p, 'my-work-search', { blur: false }); });
  await step('time', async () => { await go(p, '/my-work/time'); await shot(p, 'my-work-time'); });
  await step('plan in issue', async () => { await go(w, '/issues/2'); await w.locator('.mw-ia-plan').first().click(); await wait(w, 600); await shot(w, 'my-work-issue-plan', { blur: false }); });
  await step('calendar', async () => {
    await p.setViewportSize({ width: 1280, height: 960 }); await go(p, '/issues/calendar');
    await p.locator('button, label, a', { hasText: /^\s*My work\s*$/ }).last().click(); await p.waitForLoadState('networkidle'); await wait(p, 900); await go(p, '/issues/calendar');
    await shot(p, 'my-work-calendar'); await p.locator('.rf-cal-head button, .rf-cal-head label', { hasText: 'My work' }).first().click(); await wait(p, 500);
  });
  await step('timer', async () => {
    await p.setViewportSize({ width: 1280, height: 800 }); await go(p, '/my-work'); await p.locator('#mw-issue-2').hover(); await p.locator('#mw-issue-2 .mw-act--timer').click(); await wait(p, 1500);
    await go(p, LIST); await shot(p, 'my-work-timer-badge');
    await go(p, '/my-work'); await p.locator('#mw-issue-2').hover(); await p.locator('#mw-issue-2 .mw-act--timer').click(); await wait(p, 1200); await shot(p, 'my-work-log-time');
  });
});

await group('recurring', async () => {
  const p = await open(1480, 900);
  await step('detail', async () => { await go(p, '/issues/15'); await shot(p, 'recurring-issue'); });
  await step('field', async () => {
    await p.setViewportSize({ width: 1480, height: 1300 }); await go(p, '/projects/office/issues/new');
    await p.locator('text=/^\\s*More options/').first().click(); await p.selectOption('#friendly_recurrence_mode', 'custom'); await p.fill('#friendly_recurrence_every', '2'); await wait(p, 400);
    await p.evaluate(() => { const f = document.querySelector('.frt-field'); const panel = f.closest('.rf-form-side, .rf-more, details') || f.parentElement; panel.id = 'crop-me'; });
    await shot(p, 'recurring-field', { crop: '#crop-me' }); await p.setViewportSize({ width: 1480, height: 900 });
  });
  // The list of a native select is drawn by the system and is missing in screenshots. With base-select the browser draws it in the page.
  const pick = async (select) => {
    await p.addStyleTag({ content: `${select}, ${select}::picker(select) { appearance: base-select; } ${select}::picker(select) { border: 1px solid #d5dae3; border-radius: 9px; background: #fff; padding: 4px; position-area: block-end span-inline-end; position-try: none; } ${select} option { padding: 5px 10px; }` });
    await p.locator(select).click(); await wait(p, 400);
  };
  const form = async () => { await p.setViewportSize({ width: 1480, height: 1700 }); await go(p, '/projects/office/issues/new'); await p.locator('text=/^\\s*More options/').first().click(); };
  await step('options', async () => { await form(); await pick('#friendly_recurrence_mode'); await shot(p, 'recurring-intervals', { crop: '.frt-field', below: 245, blur: false, keepMouse: true }); });
  await step('units', async () => { await form(); await p.selectOption('#friendly_recurrence_mode', 'custom'); await p.fill('#friendly_recurrence_every', '2'); await pick('#friendly_recurrence_unit'); await shot(p, 'recurring-custom', { crop: '.frt-field', below: 142, blur: false, keepMouse: true }); });
  await step('popup', async () => {
    await p.setViewportSize({ width: 1280, height: 1000 }); await go(p, LIST); await p.locator('a.rf-new-issue:visible').click(); await wait(p, 1000);
    await p.locator('.rf-qi-modal input[type=text]').first().fill('Check the fire extinguishers'); await p.click('#rf-qi-more-toggle');
    await p.selectOption('#rf-qi-recurrence-mode', 'custom'); await p.fill('#rf-qi-recurrence-every', '3'); await p.selectOption('#rf-qi-recurrence-unit', 'months'); await wait(p, 300);
    await p.locator('#rf-qi-recurrence-mode').scrollIntoViewIfNeeded(); await shot(p, 'recurring-quick-issue');
  });
  await step('stop', async () => { await p.setViewportSize({ width: 1480, height: 900 }); await go(p, '/issues/15'); await shot(p, 'recurring-stop', { crop: ['div.subject', '.frt-attributes'] }); });
  await step('reject', async () => { await go(p, '/issues/15/edit'); await p.selectOption('#issue_status_id', { label: 'Rejected' }); await wait(p, 1500); await shot(p, 'recurring-end-notice', { crop: '.frt-close-notice' }); });
  await step('notice', async () => { await go(p, '/issues/15/edit'); await p.selectOption('#issue_status_id', { label: 'Closed' }); await wait(p, 1500); await p.locator('.frt-close-notice').scrollIntoViewIfNeeded(); await shot(p, 'recurring-close-notice'); });
  await step('closed', async () => {
    await p.locator('#issue-form input[type=submit][name=commit]').first().click(); await p.waitForLoadState('networkidle'); await wait(p, 600); await go(p, '/issues/15'); await shot(p, 'recurring-closed');
    const next = await p.evaluate(() => document.querySelector('.frt-next a')?.getAttribute('href')); console.log('next', next); if (next) { await go(p, next); await shot(p, 'recurring-next'); }
  });
});
await close();
