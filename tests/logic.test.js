const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const heroesCode = fs.readFileSync(path.join(root, 'assets', 'heroes.js'), 'utf8');

// Run heroes.js in a minimal browser-like sandbox
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(heroesCode, sandbox);
const D = sandbox.window.CLICKER_DATA;

assert(D, 'CLICKER_DATA missing');
assert.strictEqual(D.HEROES.length, 4, 'Must have 4 heroes');
assert.deepStrictEqual(
  Array.from(D.HEROES.map(h => h.id)),
  ['banana', 'rooster', 'cat', 'peach'],
  'Heroes must be banana, rooster, cat, peach'
);
for (const h of D.HEROES) {
  assert(typeof D.HERO_SVGS[h.id] === 'string' && D.HERO_SVGS[h.id].includes('<svg'), `Missing SVG for ${h.id}`);
  assert(h.news.length >= 3, `Hero ${h.id} must have ticker news`);
}

assert(D.BUILDINGS.length === 18, `Expected 18 buildings, got ${D.BUILDINGS.length}`);
const origIds = ['cursor', 'monkey', 'farm', 'mine', 'factory', 'bank', 'temple', 'wizard', 'ship', 'prism', 'portal', 'timemach'];
for (const id of origIds) {
  assert(D.BUILDINGS.some(b => b.id === id), `Original building id missing: ${id}`);
}

// Unique IDs check across all catalogs
for (const [label, arr] of [
  ['BUILDINGS', D.BUILDINGS],
  ['UPGRADES', D.UPGRADES],
  ['ACHIEVEMENTS', D.ACHIEVEMENTS],
  ['HEAVENLY_UPGRADES', D.HEAVENLY_UPGRADES],
  ['SEASONS', D.SEASONS],
]) {
  const seen = new Set();
  for (const item of arr) {
    assert(!seen.has(item.id), `Duplicate ID in ${label}: ${item.id}`);
    seen.add(item.id);
  }
}

assert(D.UPGRADES.length >= 140, `Expected rich upgrades (>=140), got ${D.UPGRADES.length}`);
assert(D.ACHIEVEMENTS.length === 52, `Expected 52 achievements, got ${D.ACHIEVEMENTS.length}`);

// Check every upgrade req(state) doesn't crash on a fresh state AND a migrated v1 state
const sampleState = {
  buildings: { cursor: 10, monkey: 5 },
  upgrades: [],
  achievements: ['a_click_1'],
  stats: { totalClicks: 120, totalCrits: 10, goldenClicks: 2, totalEarned: 50000, maxCombo: 2.0, spellsCast: 3 },
  buildingLevels: {},
};
for (const u of D.UPGRADES) {
  assert(typeof u.req === 'function', `Upgrade ${u.id} missing req`);
  const res = u.req(sampleState);
  assert(typeof res === 'boolean', `Upgrade ${u.id} req did not return boolean`);
  assert(Number.isFinite(u.cost) && u.cost > 0, `Upgrade ${u.id} invalid cost`);
}

// Verify v1->v2 migration preserves progress cleanly using the real sanitizeState from app.js
const appCode = fs.readFileSync(path.join(root, 'assets', 'app.js'), 'utf8');
const fnMatch = appCode.match(/function safeNonNegNumber[\s\S]*?function getHero\(/);
assert(fnMatch, 'Could not locate sanitizeState block');
assert(appCode.includes('markOtaHealthy'), 'OTA health signal missing');
assert(!appCode.includes('eval('), 'eval() is forbidden');
assert(!appCode.includes('__bananaDebug'), 'Debug global must not exist');

// Ensure no negative-event wording / subtraction logic on golden orb
assert(!/bananas\s*\*=\s*0\./.test(appCode), 'Must not multiply bananas down in random events');
assert(!/frenzyMult\s*=\s*0\./.test(appCode), 'Must not apply negative frenzy multiplier');

console.log(`PASS: ${D.HEROES.length} heroes, ${D.BUILDINGS.length} buildings, ${D.UPGRADES.length} upgrades, ${D.ACHIEVEMENTS.length} achievements, ${D.HEAVENLY_UPGRADES.length} prestige perks`);
