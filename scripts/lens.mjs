import { meta } from '../src/data/meta.js';
import { guides } from '../src/data/guides.js';
import { posts } from '../src/data/posts.js';
const all = [...Object.values(meta), ...guides.map((g) => ({ path: g.slug, kw: g.kw, title: g.title, description: g.description })), ...posts.map((p) => ({ path: p.slug, kw: p.kw, title: p.title, description: p.description }))];
for (const m of all) {
  const t = m.title.length, d = m.description.length;
  const kwPos = m.kw && m.kw !== '-' ? m.title.toLowerCase().indexOf(m.kw) : 0;
  const kwDesc = m.kw && m.kw !== '-' ? m.description.toLowerCase().split(m.kw).length - 1 : 1;
  const flags = [(t < 30 || t > 60) && `T${t}`, (d < 140 || d > 160) && `D${d}`, kwPos < 0 || kwPos > 45 ? `kwT${kwPos}` : '', kwDesc !== 1 && `kwD${kwDesc}`, !m.description.startsWith('Surf IPTV') && 'brand'].filter(Boolean);
  if (flags.length) console.log(m.path, flags.join(' '), `(${t}/${d})`);
}
console.log('checked', all.length);
