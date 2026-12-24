import Link from '@/components/Link';
import Img from '@/components/Img';
import JsonLd from '@/components/JsonLd';
import KeepReading from '@/components/KeepReading';
import { PageHead, Section, CtaBand } from '@/components/Shell';
import { imageAlt } from '@/data/images';
import { meta } from '@/data/meta';
import { posts } from '@/data/posts';
import { buildMetadata, organization, website, webpage, breadcrumb, graph } from '@/lib/seo';

export const metadata = buildMetadata(meta.blog);

const crumbs = [{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog/' }];
const fmtDate = (iso) => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-CA', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const link = { 'cut-the-cord-canada': 'Read the four-week plan', 'reliable-iptv-provider-canada': 'Read the twelve checks', 'iptv-at-the-cottage': 'Read the cottage test plan' };

export default function BlogIndex() {
  const data = graph(organization(), website(), webpage({ path: '/blog/', title: meta.blog.title, description: meta.blog.description }, 'CollectionPage'), breadcrumb(crumbs));
  return (
    <>
      <JsonLd data={data} />
      <PageHead crumbs={crumbs} h1="IPTV tips Canada households asked for: three guides from the support team" lead="Three short read-throughs of IPTV tips Canada viewers keep asking for: how to drop cable and keep hockey night, how to size up any seller before paying, and how to bring IPTV along to the cottage. Every one ends in a table you fill in yourself." />
      <Section>
        <div className="sw-post-list">
          {posts.map((p) => (
            <article key={p.slug} className="sw-card sw-post-card">
              <Img name={p.image} alt={`${imageAlt[p.image]} (${p.slug === posts[0].slug ? 'IPTV tips Canada guide cover' : 'guide cover'})`} sizes="(max-width: 720px) 92vw, 360px" />
              <h2 className="sw-post-title">{p.h1}</h2>
              <p>{p.teaser}</p>
              <p className="sw-post-meta">
                <span>By the Support team</span>
                <span>Published <time {...{ datetime: p.published }}>{fmtDate(p.published)}</time></span>
                <span>Updated <time {...{ datetime: p.updated }}>{fmtDate(p.updated)}</time></span>
              </p>
              <Link className="sw-card-link" href={`/blog/${p.slug}/`}>{link[p.slug]}</Link>
            </article>
          ))}
        </div>
      </Section>
      <KeepReading path="/blog/" kw={meta.blog.kw} />
      <CtaBand title="A question the guides do not answer?" text="Still stuck? Write to us on WhatsApp, open the [setup guides](/setup/) for your screen, or compare the [plans](/pricing/)." waText="Hi Surf IPTV, I have a question: " waLabel="Ask the support team" href="/support/" hrefLabel="fix a fault" />
    </>
  );
}
