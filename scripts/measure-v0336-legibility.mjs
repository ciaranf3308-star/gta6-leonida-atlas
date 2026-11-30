// v0.33.6 legibility sheet: renders every ViceWire glyph at 24px and
// 48px inside the teardrop pin (and raw on white), screenshots it at
// 390px DPR 2 so the glyphs can be judged at the sizes the map uses.
// Not shipped — a lane measurement tool only.
/* global window, document */
import { execFileSync } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';
import { chromium } from 'playwright';

const OUT = new URL('../hidden_files/v0336-demos/', import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });

const entry = `
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { VicewireIcons } from '../src/features/map/vicewire-icons.tsx';
const PIN_COLORS = {
  card: '#6FB7E8', lootbox: '#F2C230', container: '#2EC4B6', pill: '#7C3AED',
  camera: '#A9805B', meteorite: '#5A6470', hoop: '#F28C28', spraycan: '#A06CD5',
  flamingo: '#F27FB0', watch: '#8A919E', lotus: '#58B368', magazine: '#5B8DEF',
  chest: '#E8B64C', egg: '#A8D94A', bottle: '#4AD0D8', fish: '#2E6FB0',
  car: '#E5484D', home: '#E07A5F', dumbbell: '#ff8a5c', kettlebell: '#7ddb8a',
  pistol: '#c9a9ef', crown: '#ff8f8f',
};
const keys = Object.keys(VicewireIcons);
const pin = (key, size) => {
  const Icon = VicewireIcons[key];
  const color = PIN_COLORS[key] ?? '#73cbbb';
  const svg = renderToStaticMarkup(React.createElement(Icon, { size: Math.round(size * 0.55), color: '#fff', strokeWidth: 2.1 }));
  const face = size === 48 ? 38 : 26;
  return '<div class="cell"><div class="pin" style="--pin-color:' + color + ';width:' + face + 'px;height:' + face + 'px">' + svg + '</div><div class="cap">' + key + '</div></div>';
};
const raw = (key, size) => {
  const Icon = VicewireIcons[key];
  const svg = renderToStaticMarkup(React.createElement(Icon, { size, color: '#1b1815', strokeWidth: 2 }));
  return '<div class="cell"><div class="raw">' + svg + '</div><div class="cap">' + key + '</div></div>';
};
const css = '<style>body{font:12px system-ui;background:#f6f0e5;color:#1b1815;margin:0;padding:12px}h2{font-size:15px;margin:18px 0 8px}.grid{display:flex;flex-wrap:wrap;gap:10px}.cell{width:64px;text-align:center}.cap{font-size:10px;margin-top:4px;word-break:break-all}.pin{position:relative;display:grid;place-items:center;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:var(--pin-color);border:2px solid #0b1018e6;color:#fff;box-shadow:0 2px 8px #0008}.pin svg{transform:rotate(45deg);position:relative;top:-1px}.raw{display:grid;place-items:center;height:48px}.raw svg{display:block}</style>';
const html = '<!doctype html><html><head><meta charset="utf-8">' + css + '</head><body>'
  + '<h2>Teardrop pins at 48px face (street zoom)</h2><div class="grid">' + keys.map((k) => pin(k, 48)).join('') + '</div>'
  + '<h2>Teardrop pins at 26px face (island zoom)</h2><div class="grid">' + keys.map((k) => pin(k, 24)).join('') + '</div>'
  + '<h2>Raw glyphs at 48px (drawing check)</h2><div class="grid">' + keys.map((k) => raw(k, 48)).join('') + '</div>'
  + '<h2>Raw glyphs at 24px (drawing check)</h2><div class="grid">' + keys.map((k) => raw(k, 24)).join('') + '</div>'
  + '</body></html>';
console.log(html);
`;
const entryPath = new URL('./.v0336-legibility-entry.tsx', import.meta.url).pathname;
writeFileSync(entryPath, entry);
const tsx = new URL('../node_modules/.bin/tsx', import.meta.url).pathname;
const html = execFileSync(tsx, [entryPath], { encoding: 'utf8' });
import { unlinkSync } from 'node:fs';
unlinkSync(entryPath);
writeFileSync(`${OUT}legibility.html`, html);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
await page.goto(`file://${OUT}legibility.html`);
await page.waitForTimeout(500);
await page.screenshot({ path: `${OUT}legibility-48.png`, fullPage: false });
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight * 0.45));
await page.waitForTimeout(200);
await page.screenshot({ path: `${OUT}legibility-24.png` });
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await page.waitForTimeout(200);
await page.screenshot({ path: `${OUT}legibility-raw.png` });
await browser.close();
console.log('wrote', `${OUT}legibility.html`);
