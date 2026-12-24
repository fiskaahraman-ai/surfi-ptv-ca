import Link from '@/components/Link';

export const metadata = { title: 'Page not found | Surf IPTV', robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <section className="sw-sec">
      <div className="sw-wrap sw-narrow">
        <h1>That page is not here</h1>
        <p className="sw-lead">The address may have changed or been mistyped. Start from one of these pages.</p>
        <p><Link className="sw-btn" href="/">Back to Surf IPTV</Link> <Link className="sw-btn sw-btn--line" href="/pricing/">See plans</Link></p>
      </div>
    </section>
  );
}
