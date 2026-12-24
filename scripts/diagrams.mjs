// Renders src/data/diagrams.js to assets/source/<name>.png (1600x840) with Edge through puppeteer-core.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { diagrams } from '../src/data/diagrams.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const req = createRequire('C:/pr/aagent atoumiotn/tools/package.json');
const puppeteer = req('puppeteer-core');
const out = path.join(root, 'assets', 'source');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const css = `*{box-sizing:border-box}body{margin:0;width:1600px;height:840px;background:#EAF1F5;font-family:'Segoe UI',Arial,sans-serif;color:#0E2A3A;display:flex;flex-direction:column;padding:70px 90px}
h1{font-size:54px;margin:0 0 46px;color:#0B5D8C;letter-spacing:-.5px}.bar{width:120px;height:8px;background:#F28C28;border-radius:4px;margin-bottom:26px}
.path{display:flex;align-items:stretch;gap:0;margin-top:20px}.node{flex:1;background:#fff;border:3px solid #0B5D8C;border-radius:22px;padding:34px 22px;font-size:34px;font-weight:700;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;position:relative}
.node b{display:flex;width:56px;height:56px;border-radius:50%;background:#0B5D8C;color:#fff;align-items:center;justify-content:center;font-size:30px}.arr{width:46px;display:flex;align-items:center;justify-content:center;font-size:44px;color:#F28C28;font-weight:800}
.list{display:flex;flex-direction:column;gap:22px}.item{background:#fff;border-radius:18px;padding:24px 30px;font-size:36px;font-weight:600;display:flex;align-items:center;gap:26px;border-left:12px solid #0B5D8C}
.tick{width:46px;height:46px;border-radius:50%;background:#0B5D8C;color:#fff;font-size:30px;display:flex;align-items:center;justify-content:center;flex:none}.foot{margin-top:auto;font-size:26px;color:#4B6677}`;

const html = (d) => {
  const body = d.kind === 'path'
    ? `<div class="path">${d.nodes.map((n, i) => `<div class="node"><b>${i + 1}</b>${esc(n)}</div>${i < d.nodes.length - 1 ? '<div class="arr">&rsaquo;</div>' : ''}`).join('')}</div>`
    : `<div class="list">${d.items.map((n) => `<div class="item"><span class="tick">&#10003;</span>${esc(n)}</div>`).join('')}</div>`;
  return `<!doctype html><meta charset="utf-8"><style>${css}</style><div class="bar"></div><h1>${esc(d.title)}</h1>${body}<div class="foot">Surf IPTV setup notes</div>`;
};

const browser = await puppeteer.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: 'new' });
const page = await browser.newPage();
await page.setViewport({ width: 1600, height: 840 });
for (const d of diagrams) {
  await page.setContent(html(d));
  await page.screenshot({ path: path.join(out, `${d.name}.png`) });
}
await browser.close();
console.log(`diagrams: ${diagrams.length}`);
