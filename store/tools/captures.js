// Real screens of the release build (www/) at 1080x1920 for the Play screenshots.
// Usage: node store/tools/captures.js  -> store/tools/raw/*.png
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const ROOT = path.resolve(__dirname, '../..');
const OUT = path.join(__dirname, 'raw');
fs.mkdirSync(OUT, { recursive: true });

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', e => errs.push(e.message));
  await page.goto('file://' + path.join(ROOT, 'www/index.html'));
  await page.waitForTimeout(900);
  await page.click('#bStart');
  await page.waitForTimeout(600);
  const clean = () => page.evaluate(() => { document.querySelectorAll('.mbg').forEach(m => m.remove()); const t = document.querySelector('#toast'); if (t) t.classList.remove('show'); });
  await clean();
  await page.evaluate(() => {
    const S = window.__T.S;
    S.tips = { line: 1, bomb: 1, rainbow: 1, boost: 1, tut: 1, cov_garden: 1, cov_kitchen: 1, cov_knit: 1, cov_craft: 1 };
    S.music = false; S.sfx = false;
  });
  const snap = async n => { await clean(); await page.screenshot({ path: path.join(OUT, n + '.png') }); };
  const level = async (n, specials) => {
    await page.evaluate(n => { window.__T.startLevel(n); }, n);
    await page.waitForTimeout(2600); await clean();
    await page.evaluate(sp => { const G = window.__T.G; for (const [r, c, s] of sp) G.grid[r][c].special = s; document.querySelectorAll('.lbub,.praise').forEach(e => e.style.display = 'none'); }, specials);
    await page.waitForTimeout(3200);
  };
  // 1. garden gameplay
  await page.evaluate(() => { const S = window.__T.S; S.level = 9; for (let i = 1; i < 9; i++) S.best[i] = 3; S.coins = 1240; });
  await level(7, [[2, 2, 'h'], [4, 5, 'bomb'], [6, 1, 'rainbow']]);
  await snap('1-garden');
  // 2. map at the gate between world 1 and world 2
  await page.evaluate(() => { const T = window.__T, S = T.S; T.G.on = false; S.level = 49; for (let i = 1; i < 49; i++) S.best[i] = 2 + (i % 3 ? 1 : 0); S.chests = [10, 20, 30]; S.bank = 6; document.querySelectorAll('.screen').forEach(s => s.classList.toggle('on', s.id === 'sMain')); T.showView('deco'); T.showView('map'); });
  await page.waitForTimeout(900);
  await page.evaluate(() => { const sc = document.querySelector('#mapScroll'); sc.scrollTop -= 330; });
  await page.waitForTimeout(500);
  await snap('2-map');
  // 3. phrases album
  await page.evaluate(() => { window.__T.S.phSeen = 0; window.__T.showView('phr'); });
  await page.waitForTimeout(500);
  await snap('3-phrases');
  // 4. decorating the garden
  await page.evaluate(() => { const S = window.__T.S; S.deco.garden = window.__T.ROOMS[0].tasks.slice(0, 8).map(t => t.id); S.bank = 8; S.room = 'garden'; window.__T.showView('deco'); });
  await page.waitForTimeout(700);
  await snap('4-decor');
  // 5. kitchen world gameplay
  await page.evaluate(() => { const S = window.__T.S; S.level = 53; });
  await level(52, [[1, 3, 'v'], [3, 6, 'bomb'], [5, 2, 'h'], [6, 5, 'rainbow']]);
  await snap('5-kitchen');
  // 6. knitting world gameplay (spare)
  await page.evaluate(() => { const S = window.__T.S; S.level = 103; });
  await level(103, [[2, 4, 'h'], [5, 1, 'bomb'], [6, 6, 'rainbow']]);
  await snap('6-knit');
  console.log(errs.length ? 'ERRORS ' + errs.join(' | ') : 'captures ok');
  await browser.close();
})();
