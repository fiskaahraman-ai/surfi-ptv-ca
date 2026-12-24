import Link from '@/components/Link';
import Logo from './Logo';
import { nav, site } from '@/config/site';

export default function Footer() {
  return (
    <footer className="sw-footer">
      <div className="sw-wrap sw-footer-grid">
        <div className="sw-footer-brand">
          <Link href="/" className="sw-logo-link" aria-label="Surf IPTV home"><Logo /></Link>
          <p>Surf IPTV is a Canadian-dollar IPTV subscription for homes from Halifax to Vancouver: one login, 1 to 3 screens, help on WhatsApp at any hour.</p>
        </div>
        <nav aria-label="Explore" className="sw-footer-col">
          <p className="sw-footer-title">Explore</p>
          {nav.main.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
          <Link href="/iptv-canada/">IPTV in Canada</Link>
        </nav>
        <nav aria-label="Company" className="sw-footer-col">
          <p className="sw-footer-title">More</p>
          {nav.more.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </nav>
        <nav aria-label="Policies" className="sw-footer-col">
          <p className="sw-footer-title">Policies</p>
          {nav.policies.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </nav>
      </div>
      <div className="sw-wrap sw-footer-base">
        <p>&copy; {new Date().getFullYear()} {site.name}. All rights reserved. Prices in Canadian dollars. Last reviewed December 2026.</p>
      </div>
    </footer>
  );
}
