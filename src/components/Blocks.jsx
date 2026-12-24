import Link from '@/components/Link';
import Img from './Img';
import { rich } from '@/lib/rich';
import DataPlanner from './DataPlanner';
import CableWorksheet from './CableWorksheet';
import DevTable from './DevTable';
import { guides } from '@/data/guides';
import { imageAlt } from '@/data/images';
import { IconArrow, IconPuck, IconFilm, IconTv, IconKids, IconNews, IconGlobe, IconWave } from './Icons';

const icons = { puck: IconPuck, film: IconFilm, tv: IconTv, kids: IconKids, news: IconNews, globe: IconGlobe, wave: IconWave };

export function Faq({ items, open = false }) {
  return (
    <div className="sw-faq">
      {items.map((it) => (
        <details key={it.q} className="sw-faq-item" open={open || undefined}>
          <summary><span>{it.q}</span></summary>
          <p>{rich(it.a)}</p>
        </details>
      ))}
    </div>
  );
}

export function Steps({ items }) {
  return (
    <ol className="sw-steps">
      {items.map((s, i) => (
        <li key={s.title} className="sw-step">
          <span className="sw-step-n" aria-hidden="true">{i + 1}</span>
          <h3>{s.title}</h3>
          <p>{rich(s.body)}</p>
        </li>
      ))}
    </ol>
  );
}

export function Table({ head, rows, caption }) {
  return (
    <div className="sw-table-wrap" tabIndex={0} role="region" aria-label={caption || 'Table'}>
      <table className="sw-table">
        {caption && <caption>{caption}</caption>}
        <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>{r.map((c, j) => (j === 0 ? <th key={j} scope="row">{rich(c)}</th> : <td key={j}>{rich(c)}</td>))}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Cards({ items, cols = 3 }) {
  return (
    <div className={`sw-cards sw-cards--${cols}`}>
      {items.map((c) => {
        const Icon = icons[c.icon];
        return (
          <article key={c.title} className="sw-card">
            {Icon && <span className="sw-card-icon"><Icon /></span>}
            <h3>{c.title}</h3>
            <p>{rich(c.body)}</p>
            {c.href && <Link className="sw-card-link" href={c.href}>{c.linkText} <IconArrow width={16} height={16} /></Link>}
          </article>
        );
      })}
    </div>
  );
}

export function Figure({ name, alt, caption, cls = "", priority = false, sizes = '(max-width: 720px) 92vw, 760px' }) {
  return (
    <figure className={`sw-figure ${cls}`}>
      <Img name={name} alt={alt || imageAlt[name]} sizes={sizes} priority={priority} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export function Blocks({ blocks }) {
  return blocks.map((b, i) => {
    switch (b.t) {
      case 'h2': return <h2 key={i}>{rich(b.x)}</h2>;
      case 'h3': return <h3 key={i}>{rich(b.x)}</h3>;
      case 'p': return <p key={i}>{rich(b.x)}</p>;
      case 'ul': return <ul key={i} className="sw-list">{b.items.map((t, j) => <li key={j}>{rich(t)}</li>)}</ul>;
      case 'ol': return <ol key={i} className="sw-list sw-list--num">{b.items.map((t, j) => <li key={j}>{rich(t)}</li>)}</ol>;
      case 'note': return <aside key={i} className="sw-note">{rich(b.x)}</aside>;
      case 'table': return <Table key={i} head={b.head} rows={b.rows} caption={b.caption} />;
      case 'cards': return <Cards key={i} items={b.items} cols={b.cols} />;
      case 'steps': return <Steps key={i} items={b.items} />;
      case 'faq': return <Faq key={i} items={b.items} open />;
      case 'img': return <Figure key={i} name={b.name} alt={b.alt} caption={b.caption} />;
      case 'planner': return <DataPlanner key={i} />;
      case 'worksheet': return <CableWorksheet key={i} />;
      case 'devtable': return <DevTable key={i} />;
      case 'hub': return <Cards key={i} cols={2} items={guides.map((g) => ({ title: g.device.length < 6 ? g.device + ' setup' : g.device, body: g.devNote, href: '/setup/' + g.slug + '/', linkText: g.hubAnchor }))} />;
      default: return null;
    }
  });
}
