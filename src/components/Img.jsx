import { preload } from 'react-dom';
import manifest from '@/data/image-manifest.json';

export const HERO_BREAKPOINT = 900;
const phoneMedia = `(max-width: ${HERO_BREAKPOINT}px)`;
const set = (base, widths) => widths.map((w) => `/img/${base}-${w}.webp ${w}w`).join(', ');

// Responsive image for a static export: srcset + sizes from the build-time widths, explicit width/height (no CLS).
// The hero entry renders <picture> with a separate phone crop.
export default function Img({ name, alt, sizes = '100vw', priority = false, className, style }) {
  const m = manifest[name];
  if (!m) throw new Error(`Unknown image ${name}`);
  if (m.hero) {
    return (
      <picture>
        <source media={phoneMedia} srcSet={set(`${name}-m`, m.phone.widths)} sizes="100vw" />
        <source srcSet={set(name, m.widths)} sizes={sizes} />
        <img src={`/img/${name}-${m.widths[1] || m.widths[0]}.webp`} width={m.width} height={m.height} alt={alt} className={className} style={style} loading="eager" fetchPriority="high" decoding="sync" />
      </picture>
    );
  }
  const fallback = m.widths[Math.min(1, m.widths.length - 1)];
  return (
    <img
      src={`/img/${name}-${fallback}.webp`}
      srcSet={set(name, m.widths)}
      sizes={sizes}
      width={m.width}
      height={m.height}
      alt={alt}
      className={className}
      style={style}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
    />
  );
}

export function preloadHero(name, sizes = '100vw') {
  const m = manifest[name];
  if (!m?.hero) return;
  preload(`/img/${name}-m-${m.phone.widths[1]}.webp`, { as: 'image', type: 'image/webp', media: phoneMedia, imageSrcSet: set(`${name}-m`, m.phone.widths), imageSizes: '100vw', fetchPriority: 'high' });
  preload(`/img/${name}-${m.widths[1]}.webp`, { as: 'image', type: 'image/webp', media: `(min-width: ${HERO_BREAKPOINT + 1}px)`, imageSrcSet: set(name, m.widths), imageSizes: sizes, fetchPriority: 'high' });
}
