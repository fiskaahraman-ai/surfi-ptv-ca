import Link from '@/components/Link';
import Breadcrumbs from './Breadcrumbs';
import { IconChat, IconArrow } from './Icons';
import { waLink } from '@/config/site';
import { rich } from '@/lib/rich';

// Header block of every inner page: breadcrumbs, one H1, a lead paragraph.
export function PageHead({ crumbs, h1, lead, updated }) {
  return (
    <div className="sw-pagehead">
      <div className="sw-wrap sw-narrow">
        <Breadcrumbs crumbs={crumbs} />
        <h1>{h1}</h1>
        {lead && <p className="sw-lead">{rich(lead)}</p>}
        {updated && <p className="sw-updated">Last updated <time {...{ datetime: updated.iso }}>{updated.label}</time></p>}
      </div>
    </div>
  );
}

export function Section({ alt = false, narrow = false, children, className = '', id }) {
  return (
    <section id={id} className={`sw-sec${alt ? ' sw-sec--alt' : ''} ${className}`}>
      <div className={`sw-wrap${narrow ? ' sw-narrow sw-prose' : ''}`}>{children}</div>
    </section>
  );
}

export function SectionHead({ title, intro }) {
  return (
    <div className="sw-sechead">
      <h2>{rich(title)}</h2>
      {intro && <p>{rich(intro)}</p>}
    </div>
  );
}

// Closing band: one heading, one line, a WhatsApp button and an optional internal link.
export function CtaBand({ title, text, waText, waLabel = 'Message us on WhatsApp', href, hrefLabel }) {
  return (
    <section className="sw-sec sw-cta">
      <div className="sw-wrap sw-cta-row">
        <div>
          <h2>{title}</h2>
          <p>{rich(text)}</p>
        </div>
        <div className="sw-cta-actions">
          <a className="sw-btn sw-btn--sun" href={waLink(waText)} target="_blank" rel="noopener noreferrer">
            <IconChat width={20} height={20} /> {waLabel}
          </a>
          {href && <Link className="sw-btn sw-btn--line" href={href}>{hrefLabel} <IconArrow width={18} height={18} /></Link>}
        </div>
      </div>
    </section>
  );
}

// Slow sideways strip of channel-group chips (text only, no posters). Still under reduced motion.
export function GroupStrip({ items }) {
  return (
    <div className="sw-strip" role="group" aria-label="Channel groups, scrolling sideways">
      <ul className="sw-strip-track">
        {items.map((t) => <li key={t}>{t}</li>)}
        {items.map((t) => <li key={`${t}-b`} aria-hidden="true">{t}</li>)}
      </ul>
    </div>
  );
}
