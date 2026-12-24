// Build-time image pipeline: responsive WebP widths (static export does not optimise images) and one 1200x630 OG image.
// Run by `npm run build` before `next build`. Output: public/img, public/og, src/data/image-manifest.json
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { images } from '../src/data/images.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = path.join(root, 'assets', 'source');
const imgDir = path.join(root, 'public', 'img');
const ogDir = path.join(root, 'public', 'og');
fs.mkdirSync(imgDir, { recursive: true });
fs.mkdirSync(ogDir, { recursive: true });

const manifest = {};
const enc = (r, file, q) => r.webp({ quality: q, effort: 5 }).toFile(file);

for (const im of images) {
  const file = path.join(srcDir, im.source);
  const input = im.cut ? await sharp(file).extract(im.cut).toBuffer() : file;
  const meta = await sharp(input).metadata();
  if (im.hero) {
    const d = im.desktop;
    const p = im.phone;
    const dBuf = await sharp(input).extract(d.cut).toBuffer();
    const pBuf = await sharp(input).extract(p.cut).toBuffer();
    const dh = d.cut.height / d.cut.width;
    const ph = p.cut.height / p.cut.width;
    for (const w of d.widths) await enc(sharp(dBuf).resize({ width: w, height: Math.round(w * dh), kernel: 'lanczos3' }).sharpen({ sigma: 0.5 }), path.join(imgDir, `${im.name}-${w}.webp`), im.quality || 62);
    for (const w of p.widths) await enc(sharp(pBuf).resize({ width: w, height: Math.round(w * ph), kernel: 'lanczos3' }).sharpen({ sigma: 0.5 }), path.join(imgDir, `${im.name}-m-${w}.webp`), im.quality || 62);
    const dw = Math.max(...d.widths);
    const pw = Math.max(...p.widths);
    manifest[im.name] = { hero: true, widths: d.widths, width: dw, height: Math.round(dw * dh), phone: { widths: p.widths, width: pw, height: Math.round(pw * ph) } };
    continue;
  }
  const [rw, rh] = im.ratio || [3, 2];
  const widths = (im.widths || [480, 800, 1200]).filter((w) => w <= meta.width);
  for (const w of widths) {
    await enc(sharp(input).resize({ width: w, height: Math.round((w * rh) / rw), fit: 'cover', position: im.position || 'attention', kernel: 'lanczos3' }).sharpen({ sigma: 0.4 }), path.join(imgDir, `${im.name}-${w}.webp`), im.quality || 68);
  }
  const mw = Math.max(...widths);
  manifest[im.name] = { widths, ratio: [rw, rh], width: mw, height: Math.round((mw * rh) / rw) };
}

// OG image 1200x630 from the hero source, shared by all pages.
const hero = images.find((i) => i.hero);
await sharp(path.join(srcDir, hero.source)).extract(hero.desktop.cut).resize(1200, 630, { fit: 'cover' }).modulate({ brightness: 0.75 }).jpeg({ quality: 78 }).toFile(path.join(ogDir, 'surf-iptv.jpg'));
fs.writeFileSync(path.join(root, 'src', 'data', 'image-manifest.json'), JSON.stringify(manifest, null, 1));
console.log(`images: ${Object.keys(manifest).length} entries`);
