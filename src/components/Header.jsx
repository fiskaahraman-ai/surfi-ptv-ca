'use client';
import Link from '@/components/Link';
import { useEffect, useState } from 'react';
import Logo from './Logo';
import { IconMenu, IconClose } from './Icons';
import { nav } from '@/config/site';

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`sw-header${open ? ' menu-open' : ''}`}>
      <div className="sw-wrap sw-header-row">
        <Link href="/" className="sw-logo-link" aria-label="Surf IPTV home" onClick={close}><Logo /></Link>
        <nav className="sw-nav" aria-label="Main">
          {nav.main.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </nav>
        <div className="sw-header-cta">
          <Link href="/pricing/" className="sw-btn sw-btn--sm">See plans</Link>
        </div>
        <button type="button" className="sw-burger" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((o) => !o)}>
          {open ? <IconClose /> : <IconMenu />}
        </button>
      </div>
      <div id="mobile-menu" className={`sw-drawer${open ? ' sw-open is-open' : ''}`}>
        <nav aria-label="Mobile">
          <Link href="/" onClick={close}>Home</Link>
          {nav.main.map((l) => <Link key={l.href} href={l.href} onClick={close}>{l.label}</Link>)}
          {nav.more.map((l) => <Link key={l.href} href={l.href} onClick={close}>{l.label}</Link>)}
        </nav>
      </div>
    </header>
  );
}
