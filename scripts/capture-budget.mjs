// Captures the Yearly budget lifecycle for the guide from a SYNTHETIC demo environment.
//
//   APP_URL=http://127.0.0.1:3056 API_URL=http://127.0.0.1:5056 DEMO_DB=aa_guide_demo \
//     node scripts/capture-budget.mjs
//
// The demo backend's DEMO_PHONE must be an invented member who holds Admin and
// Budget Committee and is ticked as a Board member, with eight other invented
// Board members. The script walks one budget from start to the General Assembly
// record, so it starts by deleting that year's demo budgets: run it against the
// demo database only. Every amount is invented.
//
// NEVER point APP_URL or DEMO_DB at production or at a copy of real data: every
// screenshot is published on the internet. See README.md → "Screenshots".
import { chromium } from 'playwright';
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

const APP = process.env.APP_URL || 'http://127.0.0.1:3055';
const API = process.env.API_URL || 'http://127.0.0.1:5055';
const DB = process.env.DEMO_DB || 'aa_guide_demo';
const YEAR = Number(process.env.BUDGET_YEAR || 2026);
if (/abune-aregawi-church-app\.web\.app|abunearegawi\.church/.test(APP + API) || !/demo/.test(DB)) {
  console.error('Refusing: capture only from a local demo app and a database named *demo*.');
  process.exit(1);
}
const OUT = new URL('../public/images/reports/', import.meta.url).pathname;

const sql = (q) => {
  const db = execFileSync('psql', ['-d', DB, '-Atc', 'select current_database()']).toString().trim();
  if (db !== DB) throw new Error(`connected to ${db}, expected ${DB}`);
  return execFileSync('psql', ['-d', DB, '-Atc', q]).toString().trim();
};
const api = async (path, method = 'GET', body) => {
  const res = await fetch(`${API}${path}`, {
    method,
    headers: { Authorization: 'Bearer MAGIC_DEMO_TOKEN', ...(body ? { 'Content-Type': 'application/json' } : {}) },
    ...(body ? { body: JSON.stringify(body) } : {})
  });
  const json = await res.json();
  if (!json.success) throw new Error(`${method} ${path}: ${json.message}`);
  return json.data;
};

// Invented yearly plan, in dollars. Utilities is set to run ahead of pace and
// Security over budget against the demo ledger.
const PLAN = {
  expense: {
    EXP001: 18000, EXP003: 12000, EXP004: 900, EXP005: 2880, EXP006: 1200, EXP007: 3600,
    EXP100: 12000, EXP101: 600, EXP102: 2500, EXP103: 1200, EXP104: 1500, EXP110: 2000,
    EXP112: 1800, EXP113: 300
  },
  income: {
    dues: 18000, offering: 9000, donations: 12000, tithe: 3600, sales: 1500, vows: 900,
    other: 1200, building: 15000, relief: 1500
  }
};
const OTHER_BOARD = sql('select string_agg(id::text, \',\' order by id) from members where is_board_member and id <> 1').split(',').map(Number);

const hideChrome = (p) => p.addStyleTag({ content: '#chatbase-bubble-button,#chatbase-bubble-window,iframe[src*="chatbase"],[id^="chatbase"]{display:none!important}' }).catch(() => {});
const settle = async (p, wait = 1500) => { await p.waitForLoadState('networkidle').catch(() => {}); await hideChrome(p); await p.waitForTimeout(wait); };
const shot = async (target, file, opts = {}) => {
  mkdirSync(dirname(OUT + file), { recursive: true });
  await target.screenshot({ path: OUT + file, ...opts });
  console.log('saved reports/' + file);
};
const open = async (p) => {
  await p.goto(`${APP}/budget`); await settle(p, 2000);
  await p.locator('select').first().selectOption(String(YEAR)); await settle(p, 1500);
  await p.evaluate(() => window.scrollTo(0, 0));
};
const section = (p, label) => p.locator(`[aria-label="${label}"]`).first();
const button = (p, name) => p.getByRole('button', { name, exact: true }).first();
// Other Board members' approvals, with the history lines the app would have written.
const seedVotes = (budgetId, round, ids) => {
  sql(`insert into budget_votes (budget_id, round, member_id, decision, created_at) values ${ids.map((m) => `(${budgetId}, ${round}, ${m}, 'approve', now())`).join(',')}`);
  sql(`insert into budget_events (budget_id, event, round, member_id, details, created_at) values ${ids.map((m) => `(${budgetId}, 'vote', ${round}, ${m}, '{"decision":"approve"}', now())`).join(',')}`);
};
const top = (h = 684) => ({ clip: { x: 0, y: 0, width: 1440, height: h } });

sql(`delete from budgets where year = ${YEAR}`);

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 960 }, deviceScaleFactor: 2 });
await ctx.addInitScript(() => { try { localStorage.setItem('magic_demo_mode', 'true'); localStorage.setItem('app.lang', 'en'); localStorage.setItem('welcomeSeen', 'true'); } catch { /* ignore */ } });
// The Admin Panel reads the profile without a token in demo mode; attach the demo token (demo backend only).
await ctx.route(`${API}/api/**`, (route) => {
  const h = route.request().headers();
  return route.continue({ headers: h.authorization ? h : { ...h, authorization: 'Bearer MAGIC_DEMO_TOKEN' } });
});
const p = await ctx.newPage();

// 0. Before the first budget: the Board member column in Role Management.
await p.goto(`${APP}/admin`); await settle(p, 2500);
await p.getByRole('button', { name: /Role Management/ }).first().click(); await settle(p, 2500);
// Show the count line and the member list with its Board member column; the demo
// sign-in's fixed email is replaced with an invented one, as the other captures do.
await p.evaluate(() => {
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = w.nextNode(); n; n = w.nextNode()) n.nodeValue = n.nodeValue.split('demo@admin.com').join('selam.tesfamariam@example.org');
});
const card = p.getByText('Update Role', { exact: true }).first().locator('xpath=ancestor::div[contains(@class,"rounded")][1]');
const box = await card.boundingBox();
const scrollY = await p.evaluate(() => window.scrollY);
mkdirSync(dirname(`${OUT}../administration/x`), { recursive: true });
await p.screenshot({
  path: `${OUT}../administration/role-management-board.png`, fullPage: true,
  clip: { x: box.x, y: box.y + scrollY, width: box.width, height: Math.min(box.height, 820) }
});
console.log('saved administration/role-management-board.png');

// 1. No budget yet. The first year has no approved budget to start from.
await open(p);
await p.locator('input[name="budget-source"][value="budget"]').check();
await button(p, `Start the ${YEAR} budget`).click(); await settle(p);
await shot(p, 'budget-no-approved-last-year.png', top(624));
await p.locator('input[name="budget-source"][value="blank"]').check();
await shot(p, 'budget-start.png', top(624));
await button(p, `Start the ${YEAR} budget`).click(); await settle(p);

// 2. Fill the draft with the invented plan, then show the grid.
const [{ id }] = (await api(`/api/budgets?year=${YEAR}`)).versions;
for (const [kind, lines] of Object.entries(PLAN)) {
  for (const [key, dollars] of Object.entries(lines)) await api(`/api/budgets/${id}/lines`, 'PUT', { kind, key, yearly: dollars * 100 });
}
// A feast month: more offering in January (Timket) and September (Meskel).
await api(`/api/budgets/${id}/lines`, 'PUT', { kind: 'income', key: 'offering', months: [110000, 70000, 70000, 70000, 70000, 70000, 70000, 70000, 110000, 70000, 70000, 70000].map((c) => c) });
await api(`/api/budgets/${id}/petty-cash`, 'PUT', { cents: 30000 });
await open(p);
await shot(p, 'budget-grid.png', { fullPage: true, clip: { x: 0, y: 0, width: 1440, height: 1500 } });

// 3. Submit. Two Board members have approved; the signed-in member is about to reject.
await button(p, 'Submit to the Board').click(); await settle(p);
let b = await api(`/api/budgets/${id}`);
seedVotes(id, b.round, OTHER_BOARD.slice(0, 2));
await open(p);
const vote = section(p, 'Board vote');
await vote.scrollIntoViewIfNeeded();
await shot(vote, 'budget-vote.png');

// 4. The committee notices a mistake and withdraws it from the vote.
await button(p, 'Withdraw from the Board vote').click();
await p.getByLabel('Why are you withdrawing it?').fill('The insurance quote changed; updating that line first.');
await shot(p, 'budget-withdraw.png', top(700));
await button(p, 'Withdraw from the vote').click(); await settle(p);
await open(p);
await shot(p, 'budget-withdrawn.png', top(684));

// 5. Submitted again; this time a Board member sends it back with a reason.
await button(p, 'Submit to the Board').click(); await settle(p);
await open(p);
await section(p, 'Board vote').locator('textarea').fill('Please plan the insurance renewal at the new quote before we approve.');
await button(p, 'Reject').click(); await settle(p);
await open(p);
await shot(p, 'budget-sent-back.png', { clip: { x: 0, y: 0, width: 1440, height: 684 } });

// 6. Resubmit; four Board members approve, then the signed-in member's approval makes the majority.
await api(`/api/budgets/${id}/lines`, 'PUT', { kind: 'expense', key: 'EXP007', yearly: 4200 * 100 });
await open(p);
await button(p, 'Submit to the Board').click(); await settle(p);
b = await api(`/api/budgets/${id}`);
seedVotes(id, b.round, OTHER_BOARD.slice(0, 4));
await open(p);
await button(p, 'Approve').click(); await settle(p);
await open(p);
await shot(p, 'budget-approved.png', { clip: { x: 0, y: 0, width: 1440, height: 684 } });

// 7. Record the General Assembly's decision.
const ga = section(p, 'General Assembly decision');
await ga.scrollIntoViewIfNeeded();
await ga.locator('input[type="date"]').fill(`${YEAR}-01-25`);
await ga.locator('select').selectOption('approved');
const counts = ga.locator('input[type="number"]');
await counts.nth(0).fill('64'); await counts.nth(1).fill('5'); await counts.nth(2).fill('3');
await shot(ga, 'budget-assembly.png');
await button(p, 'Record the decision').click(); await settle(p);
await open(p);
await shot(p, 'budget-assembly-recorded.png', top(684));

// 8. A miscount is found: correct the record.
await button(p, 'Correct this record').click();
const fix = section(p, 'General Assembly decision');
await fix.locator('input[type="number"]').nth(0).fill('62');
await p.getByLabel('What was wrong').fill('Two votes for were counted twice at the door.');
await fix.scrollIntoViewIfNeeded();
await shot(fix, 'budget-correct.png');
await button(p, 'Save the correction').click(); await settle(p);
await open(p);

// 9. Planned against actual.
const plan = section(p, 'Planned against actual');
await plan.scrollIntoViewIfNeeded(); await p.waitForTimeout(600);
// A tall element is captured in pieces; the fixed header would be painted across it.
const navOff = await p.addStyleTag({ content: 'nav{visibility:hidden!important}' });
await shot(plan, 'budget-plan-vs-actual.png');
await navOff.evaluate((el) => el.remove());

// 10. The General Assembly print, as the printer sees it.
// The Print button adds this class before opening the print dialog; set it without opening one.
await p.evaluate(() => { window.scrollTo(0, 0); document.body.classList.add('printing-assembly'); });
await p.emulateMedia({ media: 'print' }); await p.waitForTimeout(600);
await shot(p.locator('[data-testid="assembly-print"]'), 'budget-print.png');
await p.emulateMedia({ media: 'screen' });
await p.evaluate(() => document.body.classList.remove('printing-assembly'));

// 11. The History of version 1.
await open(p);
const hist = section(p, 'History');
await hist.scrollIntoViewIfNeeded();
await shot(hist, 'budget-history.png');

// 12. An amendment that is no longer wanted is discarded.
await open(p);
await button(p, 'Start an amendment').click(); await settle(p);
await open(p);
await button(p, 'Discard this draft').click();
await p.getByLabel('Why is this draft being discarded?').fill('Started too early; we will amend after the March Board meeting.');
const panel = p.getByLabel('Why is this draft being discarded?');
await panel.scrollIntoViewIfNeeded();
await shot(p, 'budget-discard.png');
await p.getByRole('button', { name: 'Discard this draft', exact: true }).last().click(); await settle(p);
// The page goes back to the version in force; open the discarded one to show its notice.
await p.getByRole('button', { name: /Version 2/ }).first().click(); await settle(p);
await p.evaluate(() => window.scrollTo(0, 0));
await shot(p, 'budget-discarded.png', top(684));

await browser.close();
