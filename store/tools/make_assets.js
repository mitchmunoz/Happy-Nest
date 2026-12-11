// Happy Nest store and launcher graphics (N3: the game's own world; the studio only signs small).
// Renders with Chromium using the game's own page (fonts, Lulú, and the real piece drawings).
// Needs: node store/tools/captures.js (raw screens) and python3 store/tools/np1.py (emblem) first.
// Usage: node store/tools/make_assets.js
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '../..');
const STORE = path.join(ROOT, 'store');
const GFX = path.join(STORE, 'graficas');
const RES = path.join(ROOT, 'android/app/src/main/res');
const RAW = path.join(__dirname, 'raw');
fs.mkdirSync(GFX, { recursive: true });

const INK = '#5b2f4e', ACC = '#c2386a';
const b64 = f => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
const EMBLEM = fs.readFileSync(path.join(__dirname, 'np1-emblem-small.svg'), 'utf8');

const logo = (size, rot = -4) => `<div style="font:700 ${size}px/.92 Fredoka,sans-serif;color:#fff;transform:rotate(${rot}deg);text-align:center;
  text-shadow:0 ${size * .075}px 0 #d94f7d,${size * .05}px ${size * .05}px 0 #d94f7d,-${size * .05}px ${size * .05}px 0 #d94f7d,${size * .05}px -${size * .025}px 0 #d94f7d,-${size * .05}px -${size * .025}px 0 #d94f7d,0 ${size * .17}px ${size * .32}px rgba(120,20,60,.3)">Happy
  <span style="display:block;color:#fff3b0;text-shadow:0 ${size * .075}px 0 #d98c0b,${size * .05}px ${size * .05}px 0 #d98c0b,-${size * .05}px ${size * .05}px 0 #d98c0b,${size * .05}px -${size * .025}px 0 #d98c0b,-${size * .05}px -${size * .025}px 0 #d98c0b,0 ${size * .17}px ${size * .32}px rgba(120,60,0,.3)">Nest</span></div>`;
const lulu = (s, extra = '') => `<svg viewBox="0 0 64 64" width="${s}" height="${s}" style="${extra}"><use href="#i-lulu"/></svg>`;
const ICON_BG = 'radial-gradient(circle at 50% 36%,#fff4f8 0%,#ffd7e5 52%,#ffafc8 100%)';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 600, height: 600 } });
  const errs = [];
  page.on('pageerror', e => errs.push(e.message));
  await page.goto('file://' + path.join(ROOT, 'www/index.html'));
  await page.waitForTimeout(800);
  // pieces of the 4 worlds, drawn by the game itself
  const P = await page.evaluate(() => window.__T.THEMES.map(th => [0, 1, 2, 3, 4, 5].map(k => window.__T.pieceIcon(k, null, 192, th))));
  const sprite = await page.evaluate(() => document.querySelector('svg[aria-hidden="true"][style*="position:absolute"]').outerHTML);

  async function render(file, w, h, html, { transparent = false, opaque = false } = {}) {
    await page.setViewportSize({ width: w, height: h });
    await page.evaluate(({ sprite, html }) => {
      document.body.className = '';
      document.body.setAttribute('style', 'margin:0;padding:0;overflow:hidden;background:transparent');
      document.body.innerHTML = sprite + `<div id="art" style="position:relative;width:100vw;height:100vh;overflow:hidden">${html}</div>`;
    }, { sprite, html });
    await page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map(i => i.decode().catch(() => {}))); });
    await page.waitForTimeout(80);
    await page.screenshot({ path: file, omitBackground: transparent });
    if (opaque) execFileSync('convert', [file, '-background', '#ffffff', '-alpha', 'remove', '-alpha', 'off', 'PNG24:' + file]);
  }

  // ---------- 1. Play icon 512 (N3, symbol: Lulú, no text) ----------
  await render(path.join(GFX, 'np1_happy-nest_icono-play_512x512.png'), 512, 512,
    `<div style="position:absolute;inset:0;background:${ICON_BG};display:grid;place-items:center">${lulu(392, 'margin-top:18px')}</div>`);

  // ---------- 2. Android launcher icons ----------
  const dens = { mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 };
  for (const [d, k] of Object.entries(dens)) {
    const dir = path.join(RES, 'mipmap-' + d);
    const fg = Math.round(108 * k), lg = Math.round(48 * k);
    // adaptive foreground: Lulú inside the 66dp safe zone of the 108dp layer
    await render(path.join(dir, 'ic_launcher_foreground.png'), fg, fg,
      `<div style="position:absolute;inset:0;display:grid;place-items:center">${lulu(Math.round(fg * .76), `margin-top:${Math.round(fg * .03)}px`)}</div>`, { transparent: true });
    await render(path.join(dir, 'ic_launcher_background.png'), fg, fg, `<div style="position:absolute;inset:0;background:${ICON_BG}"></div>`);
    // legacy square and round icons
    await render(path.join(dir, 'ic_launcher.png'), lg, lg,
      `<div style="position:absolute;inset:${lg * .04}px;border-radius:${lg * .22}px;background:${ICON_BG};display:grid;place-items:center">${lulu(Math.round(lg * .78), `margin-top:${Math.round(lg * .04)}px`)}</div>`, { transparent: true });
    await render(path.join(dir, 'ic_launcher_round.png'), lg, lg,
      `<div style="position:absolute;inset:${lg * .04}px;border-radius:50%;background:${ICON_BG};display:grid;place-items:center">${lulu(Math.round(lg * .74), `margin-top:${Math.round(lg * .04)}px`)}</div>`, { transparent: true });
  }

  // ---------- 3. Splash images (same sizes as the template's) ----------
  const splashFiles = execFileSync('bash', ['-c', `cd "${RES}" && ls drawable*/splash.png`]).toString().trim().split('\n');
  for (const f of splashFiles) {
    const [w, h] = execFileSync('identify', ['-format', '%w %h', path.join(RES, f)]).toString().split(' ').map(Number);
    const m = Math.min(w, h);
    await render(path.join(RES, f), w, h,
      `<div style="position:absolute;inset:0;background:linear-gradient(180deg,#fff6f9 0%,#ffe1ea 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${m * .04}px">
        ${lulu(Math.round(m * .34))}${logo(Math.round(m * .12))}</div>`, { opaque: true });
  }

  // ---------- 4. Feature graphic 1024x500 (es / en) ----------
  const fgArt = (kicker) => {
    const deco = [[P[0][0], 560, 404, 58, -12], [P[1][3], 650, 420, 56, 8], [P[2][0], 740, 404, 56, -6], [P[3][0], 830, 420, 54, 10],
      [P[0][1], 940, 92, 46, 14], [P[1][4], 52, 72, 44, -10], [P[2][4], 92, 418, 40, 12], [P[3][4], 980, 250, 40, -8]];
    return `<div style="position:absolute;inset:0;background:linear-gradient(180deg,#ffe4ee 0%,#fff3f7 55%,#fff9fb 100%)"></div>
    <div style="position:absolute;left:820px;top:-110px;width:300px;height:300px;border-radius:50%;background:radial-gradient(circle,#fff3b0 0 38%,rgba(255,243,176,.35) 39% 60%,transparent 61%)"></div>
    <svg style="position:absolute;left:0;bottom:0" width="1024" height="170" viewBox="0 0 1024 170"><path d="M0 70 Q180 10 380 60 T760 50 T1024 40 V170 H0Z" fill="#c9eec9"/><path d="M0 110 Q240 60 520 105 T1024 95 V170 H0Z" fill="#a9e2b0"/></svg>
    ${[[60, 470], [150, 452], [300, 476], [470, 458], [960, 466], [880, 480]].map(([x, y]) => `<svg style="position:absolute;left:${x}px;top:${y - 40}px" width="34" height="34" viewBox="0 0 32 32"><use href="#i-flower"/></svg>`).join('')}
    ${deco.map(([src, x, y, s, r]) => `<img src="${src}" style="position:absolute;left:${x - s / 2}px;top:${y - s / 2}px;width:${s}px;height:${s}px;transform:rotate(${r}deg);filter:drop-shadow(0 6px 6px rgba(120,40,80,.18))">`).join('')}
    <div style="position:absolute;left:180px;top:70px;width:250px;height:250px;border-radius:50%;background:#fff;box-shadow:0 12px 30px rgba(150,40,90,.18);display:grid;place-items:center">${lulu(220, 'margin-top:10px')}</div>
    <div style="position:absolute;left:470px;top:58px;width:420px;display:flex;flex-direction:column;align-items:center;gap:22px">${logo(96)}
      <div style="font:900 20px Nunito,sans-serif;letter-spacing:.16em;white-space:nowrap;color:${ACC};background:#fff;padding:9px 22px;border-radius:99px;box-shadow:0 4px 0 #f3c6d6">${kicker}</div></div>
    <div style="position:absolute;right:16px;bottom:16px;width:56px;height:56px;border-radius:14px;background:#0b1020;display:grid;place-items:center">${EMBLEM}</div>`;
  };
  await render(path.join(GFX, 'np1_happy-nest_feature-graphic_1024x500_es.png'), 1024, 500, fgArt('JUNTA · RELÁJATE · SONRÍE'), { opaque: true });
  await render(path.join(GFX, 'np1_happy-nest_feature-graphic_1024x500_en.png'), 1024, 500, fgArt('MATCH · RELAX · SMILE'), { opaque: true });

  // ---------- 5. Phone screenshots 1080x1920 (archetype E: band + real screen) ----------
  const shots = [
    ['1-garden', 'PARTIDAS TRANQUILAS', 'JUNTA 3 Y RELÁJATE', 'Fácil de aprender, sin apuro', ['#ffe4ee', '#fff6f9'], 0],
    ['5-kitchen', 'MUNDO 2', 'RECETAS DE LA ABUELA', 'Cada 50 niveles cambia el mundo', ['#ffe9d6', '#fff7ef'], 1],
    ['2-map', 'UN CAMINO DE SORPRESAS', 'CUATRO MUNDOS', 'Jardín, cocina, tejido y manualidades', ['#e3f6e5', '#f7fff8'], 0],
    ['3-phrases', 'PARA TUS AMIGAS', 'FRASES LINDAS', 'Gana una nueva y compártela', ['#efe6ff', '#fbf8ff'], 2],
    ['4-decor', 'TUS ESTRELLAS VALEN', 'DECORA TU CASA', 'Un rincón nuevo en cada mundo', ['#fff2cf', '#fffbef'], 3],
    ['6-knit', 'MUNDO 3', 'TEJIDO CON AMOR', 'Rayos de sol, ramos y arcoíris que ayudan', ['#ece4ff', '#faf7ff'], 2],
  ];
  let i = 0;
  for (const [raw, kicker, title, sub, [c1, c2], w] of shots) {
    i++;
    const tsize = title.length > 18 ? 74 : 92;
    const side = [[P[w][0], 64, 760, 92, -14], [P[w][2], 1016, 940, 86, 12], [P[w][4], 70, 1380, 80, 10], [P[w][1], 1010, 1560, 88, -10]];
    await render(path.join(GFX, `np1_happy-nest_captura-${i}_1080x1920_es.png`), 1080, 1920,
      `<div style="position:absolute;inset:0;background:linear-gradient(180deg,${c1} 0%,${c2} 100%)"></div>
       <div style="position:absolute;left:60px;right:60px;top:84px;text-align:center">
         <div style="font:900 34px Nunito,sans-serif;letter-spacing:.2em;color:${ACC}">${kicker}</div>
         <div style="font:700 ${tsize}px/1.02 Fredoka,sans-serif;color:${INK};margin-top:14px">${title}</div>
         <div style="font:800 38px Nunito,sans-serif;color:#8a5f7c;margin-top:18px">${sub}</div></div>
       ${side.map(([src, x, y, s, r]) => `<img src="${src}" style="position:absolute;left:${x - s / 2}px;top:${y - s / 2}px;width:${s}px;height:${s}px;transform:rotate(${r}deg);opacity:.95">`).join('')}
       <div style="position:absolute;left:146px;top:430px;width:788px;height:1401px;border-radius:58px;background:#fff;padding:14px;box-shadow:0 24px 60px rgba(91,47,78,.22)">
         <img src="${b64(path.join(RAW, raw + '.png'))}" style="display:block;width:760px;height:1351px;border-radius:44px"></div>`, { opaque: true });
  }
  console.log(errs.length ? 'ERRORS ' + errs.join(' | ') : 'assets ok');
  await browser.close();
})();
