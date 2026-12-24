import { site } from '@/config/site';
import { activePlans, fmt } from '@/config/pricing';

export const OG_IMAGE = `${site.url}/og/surf-iptv.jpg`;

export function buildMetadata({ path, title, description, noindex, image }) {
  const url = site.url + path;
  const og = image || OG_IMAGE;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: { type: 'website', siteName: site.name, title, description, url, locale: 'en_CA', images: [{ url: og, width: 1200, height: 630, alt: title }] },
    twitter: { card: 'summary_large_image', title, description, images: [og] },
  };
}

const ORG_ID = `${site.url}/#organization`;
const SITE_ID = `${site.url}/#website`;

export const organization = () => ({
  '@type': 'Organization',
  '@id': ORG_ID,
  name: site.name,
  alternateName: [...site.alternateNames, site.domain],
  url: site.url + '/',
  logo: `${site.url}/icon.svg`,
  description: 'Surf IPTV sells IPTV subscriptions to Canadian households, priced in Canadian dollars for one, two or three screens.',
  areaServed: { '@type': 'Country', name: 'Canada' },
});

export const website = () => ({
  '@type': 'WebSite',
  '@id': SITE_ID,
  url: site.url + '/',
  name: site.name,
  alternateName: site.alternateNames,
  publisher: { '@id': ORG_ID },
  inLanguage: 'en-CA',
});

export const webpage = ({ path, title, description }, type = 'WebPage') => ({
  '@type': type,
  '@id': `${site.url}${path}#webpage`,
  url: site.url + path,
  name: title,
  description,
  isPartOf: { '@id': SITE_ID },
  inLanguage: 'en-CA',
  dateModified: site.updated,
});

export const breadcrumb = (crumbs) => ({
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, item: site.url + c.href })),
});

// Product with one Offer per plan at the one-screen prices (all visible on the pricing page without a click).
export const product = () => ({
  '@type': 'Product',
  '@id': `${site.url}/#product`,
  name: 'Surf IPTV subscription',
  description: 'IPTV subscription with 40,000+ live channels and 200,000+ movies and series on demand, sold in Canadian dollars for 3, 6 or 12 months.',
  brand: { '@type': 'Brand', name: site.name },
  offers: activePlans.map((p) => ({
    '@type': 'Offer',
    name: `${p.months}-month plan, 1 screen`,
    price: String(p.prices[1]),
    priceCurrency: 'CAD',
    availability: 'https://schema.org/InStock',
    url: `${site.url}/pricing/`,
    seller: { '@id': ORG_ID },
  })),
});

export const faqPage = (items) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.plain || i.a } })),
});

export const howTo = ({ name, description, steps }) => ({
  '@type': 'HowTo',
  name,
  description,
  step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.plain || s.body })),
});

export const article = (item, path, imageUrl, type = 'Article') => ({
  '@type': type,
  '@id': `${site.url}${path}#article`,
  headline: item.h1,
  description: item.description,
  datePublished: item.published,
  dateModified: item.updated,
  mainEntityOfPage: { '@id': `${site.url}${path}#webpage` },
  author: { '@type': 'Organization', name: 'Surf IPTV support team', url: `${site.url}/about/` },
  publisher: { '@id': ORG_ID },
  image: imageUrl,
  inLanguage: 'en-CA',
});

export const graph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': nodes.filter(Boolean) });
export { fmt };
