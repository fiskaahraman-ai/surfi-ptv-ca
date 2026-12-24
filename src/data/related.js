import { meta } from './meta';
import { guides } from './guides';
import { posts } from './posts';

// Link graph for the "More about" block: every indexable page gets three inbound links
// whose anchor is a wording variant of its focus keyword (never the exact phrase).
const A = {
  '/': ['the Surf IPTV home page', 'Surf IPTV plans, channels and free trial'],
  '/pricing/': ['IPTV subscription plans in Canada', 'the Canadian-dollar IPTV subscription prices'],
  '/channels/': ['live IPTV channels across Canada', 'the IPTV channels list for Canada'],
  '/features/': ['4K IPTV for Canadian homes', 'what 4K IPTV in Canada includes'],
  '/devices/': ['devices compatible with IPTV', 'the compatible devices list for IPTV'],
  '/free-trial/': ['a free IPTV trial in Canada', 'the free trial for IPTV households in Canada'],
  '/faq/': ['FAQ answers for IPTV buyers', 'the FAQ on IPTV for Canadian homes'],
  '/reseller/': ['the IPTV reseller plan for Canada', 'IPTV reseller credits in Canada'],
  '/support/': ['when IPTV is not working at home', 'the first fixes when IPTV stops working'],
  '/setup/': ['the IPTV setup guides by device', 'a step-by-step guide to IPTV setup'],
  '/blog/': ['IPTV tips for Canadian households', 'the Surf IPTV guides and tips for Canada'],
  '/iptv-canada/': ['how IPTV works in Canada', 'IPTV in Canada explained plainly'],
  '/nhl-iptv-canada/': ['NHL games on IPTV in Canada', 'which NHL games reach IPTV in Canada'],
  '/iptv-vs-cable-canada/': ['IPTV vs cable cost sheet for Canada', 'IPTV vs cable in Canada, priced out'],
  '/iptv-buffering-fix/': ['fix IPTV buffering step by step', 'the buffering fix for IPTV at home'],
  '/xtream-codes-vs-m3u/': ['Xtream Codes vs a plain M3U link', 'which of Xtream Codes or M3U your player wants'],
  '/iptv-internet-speed-requirements/': ['IPTV and internet speed requirements', 'the speed requirements for IPTV internet plans'],
  '/iptv-data-usage/': ['IPTV data and usage against your cap', 'data usage of IPTV per month'],
  '/setup/install-iptv-on-firestick/': ['install the IPTV app on a Firestick', 'Firestick steps to install IPTV'],
  '/setup/install-iptv-on-android-tv/': ['install the IPTV app on Android TV', 'Android TV steps to install IPTV'],
  '/setup/install-iptv-on-samsung-tv/': ['install the IPTV app on a Samsung TV', 'Samsung TV steps to install IPTV'],
  '/setup/install-iptv-on-lg-tv/': ['install the IPTV app on an LG TV', 'LG TV steps to install IPTV'],
  '/setup/install-iptv-on-apple-tv/': ['install the IPTV app on Apple TV', 'Apple TV steps to install IPTV'],
  '/setup/iptv-mag-box-setup/': ['MAG box setup for IPTV', 'the IPTV portal steps for a MAG box'],
  '/setup/iptv-on-iphone/': ['watching IPTV on an iPhone', 'the iPhone steps for IPTV'],
  '/setup/iptv-on-android-phone/': ['watching IPTV on an Android phone', 'the Android phone steps for IPTV'],
  '/setup/iptv-on-windows-pc/': ['watching IPTV on a Windows PC', 'the Windows PC steps for IPTV'],
  '/setup/iptv-on-mac/': ['watching IPTV on a Mac', 'the Mac steps for IPTV with VLC'],
  '/blog/cut-the-cord-canada/': ['how to cut the cord across Canada', 'the four-week plan to cut the cord in a Canadian home'],
  '/blog/reliable-iptv-provider-canada/': ['twelve checks for a reliable IPTV provider in Canada', 'how to judge a reliable IPTV provider in Canada'],
  '/blog/iptv-at-the-cottage/': ['the cottage test plan for IPTV', 'a checklist for IPTV at a cottage'],
};

const entries = [
  ...Object.values(meta).filter((m) => !m.noindex && m.kw !== '-').map((m) => ({ path: m.path, kw: m.kw })),
  ...guides.map((g) => ({ path: `/setup/${g.slug}/`, kw: g.kw })),
  ...posts.map((p) => ({ path: `/blog/${p.slug}/`, kw: p.kw })),
];

const sources = entries.filter((e) => e.path !== '/');
const inbound = {}; // source path -> [{ path, text }]
entries.forEach((t, j) => {
  [5, 13, 21].forEach((off, k) => {
    let idx = (j + off) % sources.length;
    if (sources[idx].path === t.path) idx = (idx + 1) % sources.length;
    const s = sources[idx].path;
    (inbound[s] ||= []);
    if (inbound[s].some((x) => x.path === t.path)) return;
    inbound[s].push({ path: t.path, text: A[t.path][k % 2] });
  });
});

const DISP = [[/\biptv\b/gi, 'IPTV'], [/\btv\b/gi, 'TV'], [/\bnhl\b/gi, 'NHL'], [/\bpc\b/gi, 'PC'], [/\b4k\b/gi, '4K'], [/\bm3u\b/gi, 'M3U'], [/\bmac\b/gi, 'Mac'], [/\biphone\b/gi, 'iPhone'], [/\blg\b/gi, 'LG'], [/\bmag\b/gi, 'MAG'], [/\bfaq\b/gi, 'FAQ'], [/\bandroid\b/gi, 'Android'], [/\bsamsung\b/gi, 'Samsung'], [/\bwindows\b/gi, 'Windows'], [/\bapple\b/gi, 'Apple'], [/\bcanada\b/gi, 'Canada'], [/\bxtream codes\b/gi, 'Xtream Codes'], [/\bfirestick\b/gi, 'Firestick'], [/\bsurf\b/gi, 'Surf']];
export const showKw = (kw) => DISP.reduce((s, [re, r]) => s.replace(re, r), kw);

export const keepReading = (path, kw) => ({ kw: showKw(kw), links: inbound[path] || [] });
