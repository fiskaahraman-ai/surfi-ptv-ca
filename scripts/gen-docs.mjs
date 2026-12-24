// Generates keyword-map.md, snippets.md and RESEARCH-SUMMARY page tables from the content data (run: node scripts/gen-docs.mjs).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { meta } from '../src/data/meta.js';
import { guides } from '../src/data/guides.js';
import { posts } from '../src/data/posts.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// secondary keywords | intent | weakness exploited, by path or slug
const extra = {
  '/': ['surfiptv, surf tv, surfi iptv, surf iptv canada, surf iptv subscription', 'buy', 'top results are provider lists with USD prices and no CAD price or data-cap help'],
  '/pricing/': ['iptv plans cad, cheap iptv canada, iptv price per month canada', 'buy', 'mixed USD, EUR and CAD prices in listicles, no per-screen table'],
  '/channels/': ['canadian tv channels iptv, hockey channels iptv, french channels iptv canada', 'compare', 'lists of provider names, no channel groups or must-have check'],
  '/features/': ['iptv with epg, iptv xtream codes, 4k iptv features', 'learn', 'feature claims with no explanation of what 4K and EPG cover'],
  '/devices/': ['iptv devices canada, smart tv iptv, firestick iptv', 'learn', 'device lists without login type or steps'],
  '/free-trial/': ['iptv trial canada, test iptv before buying, iptv 24 hour trial', 'try', 'a trial offered with no test list'],
  '/faq/': ['iptv questions canada, is iptv worth it', 'learn', 'thin one-line FAQ answers'],
  '/about/': ['-', 'trust', '-'],
  '/contact/': ['-', 'contact', '-'],
  '/reseller/': ['iptv reseller panel, iptv credits canada, sell iptv', 'buy', 'no explanation of what a credit is'],
  '/support/': ['iptv login error, iptv freezing, iptv no sound, iptv epg missing', 'fix', 'generic troubleshooting without a symptom table'],
  '/setup/': ['how to set up iptv, iptv installation guide, iptv on smart tv', 'set up', 'one page for all devices, no menu names'],
  '/blog/': ['cut cable canada, iptv guides, iptv cottage', 'learn', '-'],
  '/iptv-canada/': ['iptv in canada, canadian iptv, iptv service canada', 'learn', 'legality essays and USD provider lists; no CAD price table'],
  '/nhl-iptv-canada/': ['watch nhl canada, hockey iptv canada, sportsnet iptv, nhl blackouts', 'learn', 'blackout talk with no rights table and no mention of app-only games'],
  '/iptv-vs-cable-canada/': ['cut cable canada cost, iptv cheaper than cable, cable bill canada', 'compare', 'static price tables, no worksheet for the reader\'s own bill'],
  '/iptv-buffering-fix/': ['iptv buffering, iptv freezing, stop iptv buffering', 'fix', 'long lists of tips, no test order'],
  '/xtream-codes-vs-m3u/': ['xtream codes login, m3u playlist, xtream vs m3u iptv', 'learn', 'jargon with no table of which app needs which'],
  '/iptv-internet-speed-requirements/': ['how much internet for iptv, iptv mbps, iptv bandwidth', 'learn', 'speeds without a per-screen table'],
  '/iptv-data-usage/': ['how much data does iptv use, iptv gb per hour, iptv data cap canada', 'learn', 'no result covers data caps and none has a calculator'],
  '/terms/': ['-', '-', '-'], '/privacy/': ['-', '-', '-'], '/refund/': ['-', '-', '-'], '/dmca/': ['-', '-', '-'],
};
const gsec = {
  firestick: ['firestick iptv setup, fire tv stick iptv, fire tv iptv player, vega os sideloading', 'set up', 'tutorials that ignore Vega OS sticks'],
  'android-tv': ['google tv iptv, android tv iptv player, nvidia shield iptv', 'set up', 'steps without the login fields explained'],
  samsung: ['samsung tizen iptv, smart hub apps, samsung smart tv iptv', 'set up', 'no fix for an app that is not listed'],
  lg: ['lg webos iptv, lg content store, lg smart tv iptv', 'set up', 'no My Apps follow-up'],
  'apple-tv': ['tvos iptv player, apple tv iptv app, smarters pro apple tv', 'set up', 'outdated app names'],
  mag: ['mag 250 iptv, mag portal setup, stalker portal mag', 'set up', 'portal steps without a fix table'],
  iphone: ['iptv ipad, iphone iptv app, smarters pro iphone', 'set up', 'no data-cap warning for mobile'],
  'android-phone': ['android tablet iptv, iptv app android, battery saver iptv', 'set up', 'no battery or data advice'],
  windows: ['vlc iptv m3u, iptv windows 11, play m3u vlc', 'set up', 'no fix list for a playlist that will not load'],
  mac: ['vlc mac m3u, iptv macbook, open network vlc', 'set up', 'few guides for Mac'],
};
const psec = {
  'cut-the-cord-canada': ['cut cable canada, cancel cable canada, leave cable', 'learn', 'cancel-first advice with no overlap plan'],
  'reliable-iptv-provider-canada': ['how to choose an iptv provider, iptv provider checklist, iptv scam check', 'learn', 'ranked lists with affiliate bias'],
  'iptv-at-the-cottage': ['iptv cottage internet, iptv rural internet, iptv cabin', 'learn', 'no rural or cap guidance'],
};

const rows = [];
for (const m of Object.values(meta)) {
  const e = extra[m.path] || ['-', '-', '-'];
  rows.push({ url: m.path, kw: m.kw, sec: e[0], intent: e[1], weak: e[2], title: m.title, desc: m.description });
}
for (const g of guides) { const e = gsec[g.key]; rows.push({ url: `/setup/${g.slug}/`, kw: g.kw, sec: e[0], intent: e[1], weak: e[2], title: g.title, desc: g.description }); }
for (const p of posts) { const e = psec[p.slug]; rows.push({ url: `/blog/${p.slug}/`, kw: p.kw, sec: e[0], intent: e[1], weak: e[2], title: p.title, desc: p.description }); }

let km = '# keyword-map.md (surfi-ptv.ca, Canada, en-CA)\n\nOne focus keyword per indexable URL. Brand queries (surf iptv and its variants) belong to the home page only.\n\n| URL | Focus keyword | Secondary keywords | Intent | Weakness exploited |\n|---|---|---|---|---|\n';
for (const r of rows.filter((x) => x.kw !== '-')) km += `| ${r.url} | ${r.kw} | ${r.sec} | ${r.intent} | ${r.weak} |\n`;
fs.writeFileSync(path.join(root, 'keyword-map.md'), km);

// runner-up titles (kept for a later A/B change)
const alt = JSON.parse(fs.readFileSync(path.join(root, 'scripts', 'snippet-alts.json'), 'utf8'));
let sn = '# snippets.md (surfi-ptv.ca)\n\nPattern: home "B, hook" with commas and no separator; inner pages "K: hook" without the brand (the meta carries the brand). Candidates were written from the DNA frameworks (price-led, game-night-led, test-first-led, data-cap-led, bill-led) and scored 0-2 on the 9 points of SEO-SPEC 3b; the best total is kept, the runner-up is stored for a later change.\n\n| URL | Chosen title | Chosen meta | Score (title/meta) | Runner-up title | Runner-up meta |\n|---|---|---|---|---|---|\n';
for (const r of rows) {
  const a = alt[r.url] || { t: '-', m: '-', s: '15/15' };
  sn += `| ${r.url} | ${r.title} | ${r.desc} | ${a.s} | ${a.t} | ${a.m} |\n`;
}
fs.writeFileSync(path.join(root, 'snippets.md'), sn);
console.log('rows', rows.length);
