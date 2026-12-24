import { notFound } from 'next/navigation';
import Link from '@/components/Link';
import JsonLd from '@/components/JsonLd';
import KeepReading from '@/components/KeepReading';
import { Section, CtaBand } from '@/components/Shell';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Blocks } from '@/components/Blocks';
import { posts, postBySlug } from '@/data/posts';
import manifest from '@/data/image-manifest.json';
import { site } from '@/config/site';
import { buildMetadata, organization, website, webpage, breadcrumb, article, graph } from '@/lib/seo';

export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

const imgUrl = (name) => `${site.url}/img/${name}-${manifest[name].width}.webp`;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) return {};
  const m = buildMetadata({ path: `/blog/${p.slug}/`, title: p.title, description: p.description, image: imgUrl(p.image) });
  m.openGraph.type = 'article';
  return m;
}

const fmtDate = (iso) => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-CA', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export default async function Post({ params }) {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) notFound();
  const path = `/blog/${p.slug}/`;
  const crumbs = [{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog/' }, { label: p.title.split(':')[0], href: path }];
  const data = graph(organization(), website(), webpage({ path, title: p.title, description: p.description }), breadcrumb(crumbs), article(p, path, imgUrl(p.image), 'BlogPosting'));
  return (
    <>
      <JsonLd data={data} />
      <div className="sw-pagehead">
        <div className="sw-wrap sw-narrow">
          <Breadcrumbs crumbs={crumbs} />
          <h1>{p.h1}</h1>
          <p className="sw-lead">{p.lead}</p>
          <p className="sw-post-meta">
            <span>By the <Link href="/about/">Support team</Link></span>
            <span>Published <time {...{ datetime: p.published }}>{fmtDate(p.published)}</time></span>
            <span>Updated <time {...{ datetime: p.updated }}>{fmtDate(p.updated)}</time></span>
          </p>
        </div>
      </div>
      <Section>
        <div className="sw-post-body sw-prose sw-narrow"><Blocks blocks={p.blocks} /></div>
      </Section>
      <KeepReading path={path} kw={p.kw} />
      <CtaBand title="Test it on your own evening" text="Message us for a trial, then put this guide to work on your own TV tonight. More reading sits in the [blog](/blog/)." waText="Hi Surf IPTV! I would like a free trial. My TV or device is: " waLabel="Request a free trial" href="/pricing/" hrefLabel="see the plans" />
    </>
  );
}
