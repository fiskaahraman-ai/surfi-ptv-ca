import { notFound } from 'next/navigation';
import { PageHead, Section, CtaBand } from '@/components/Shell';
import { Steps, Table, Figure } from '@/components/Blocks';
import JsonLd from '@/components/JsonLd';
import KeepReading from '@/components/KeepReading';
import { guides, guideBySlug } from '@/data/guides';
import { site } from '@/config/site';
import { buildMetadata, organization, website, webpage, breadcrumb, howTo, article, graph } from '@/lib/seo';
import manifest from '@/data/image-manifest.json';
import { rich, plain } from '@/lib/rich';

export const dynamicParams = false;
export const generateStaticParams = () => guides.map((g) => ({ device: g.slug }));

const imgUrl = (name) => `${site.url}/img/${name}-${manifest[name].width}.webp`;

export async function generateMetadata({ params }) {
  const { device } = await params;
  const g = guideBySlug(device);
  if (!g) return {};
  return buildMetadata({ path: `/setup/${g.slug}/`, title: g.title, description: g.description, image: imgUrl(g.photo) });
}

const dateLabel = new Date(site.updated + 'T12:00:00Z').toLocaleDateString('en-CA', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export default async function GuidePage({ params }) {
  const { device } = await params;
  const g = guideBySlug(device);
  if (!g) notFound();
  const path = `/setup/${g.slug}/`;
  const crumbs = [{ label: 'Home', href: '/' }, { label: 'Setup', href: '/setup/' }, { label: g.device, href: path }];
  const data = graph(
    organization(), website(), webpage({ path, title: g.title, description: g.description }), breadcrumb(crumbs),
    article(g, path, imgUrl(g.photo), 'TechArticle'),
    howTo({ name: g.h1, description: plain(g.lead), steps: g.steps.map((s) => ({ title: s.title, plain: plain(s.body) })) }),
  );
  return (
    <>
      <JsonLd data={data} />
      <PageHead crumbs={crumbs} h1={g.h1} lead={g.lead} updated={{ iso: site.updated, label: dateLabel }} />
      <Section narrow>
        <Figure name={g.photo} alt={g.photoAlt} priority />
        <h2>What you need before you start</h2>
        {g.photo2 && <Figure name={g.photo2} alt={g.photo2Alt} />}
        <ul className="sw-list">{g.need.map((n, i) => <li key={i}>{rich(n)}</li>)}</ul>
        {g.note && <aside className="sw-note">{rich(g.note)}</aside>}
      </Section>
      <Section alt narrow>
        <h2>The steps, with the menu names</h2>
        <Figure name={g.d1} />
        <Steps items={g.steps} />
      </Section>
      <Section narrow>
        <h2>If a step fails</h2>
        <p>Locate the step where things went wrong. The row beside it gives the symptom and the fix that solves it most often.</p>
        <Figure name={g.d2} />
        <Table head={['Step', 'What you see', 'What to do']} rows={g.fails} caption={`Fixes for ${g.device}`} />
        <h2>Where to go next</h2>
        <p>{rich(g.related)}</p>
      </Section>
      <KeepReading path={path} kw={g.kw} />
      <CtaBand
        title={`Need a hand with ${g.device}?`}
        text="Tell us the model and the last step that worked. A person answers on WhatsApp, day or night."
        waText={`Hi Surf IPTV, I need a hand with setup on ${g.device}. I am at step: `}
        waLabel="Get setup help"
      />
    </>
  );
}
