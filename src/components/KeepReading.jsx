import Link from '@/components/Link';
import { Section } from './Shell';
import { keepReading } from '@/data/related';

// Closing block of a page: the page's own topic once more, plus three links to neighbouring pages.
export default function KeepReading({ path, kw, alt = false }) {
  const { kw: label, links } = keepReading(path, kw);
  return (
    <Section alt={alt} narrow>
      <h2>More about {label}</h2>
      <p>
        That is the short version of {label}. When the next question comes up, these pages pick it up:{' '}
        {links.map((l, i) => (
          <span key={l.path}>
            <Link href={l.path}>{l.text}</Link>
            {i < links.length - 2 ? ', ' : i === links.length - 2 ? ' and ' : ''}
          </span>
        ))}
        . We re-check the facts behind {label} whenever an app, a plan or a channel group changes.
      </p>
    </Section>
  );
}
