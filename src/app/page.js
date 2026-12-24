import Link from '@/components/Link';
import Img, { preloadHero } from '@/components/Img';
import PricingCards from '@/components/PricingCards';
import PlannerLazy from '@/components/PlannerLazy';
import JsonLd from '@/components/JsonLd';
import { Section, SectionHead, CtaBand, GroupStrip } from '@/components/Shell';
import { Cards, Faq, Steps, Table, Figure } from '@/components/Blocks';
import { IconChat } from '@/components/Icons';
import { imageAlt, heroName } from '@/data/images';
import { meta } from '@/data/meta';
import { posts } from '@/data/posts';
import { waLink, wa } from '@/config/site';
import { buildMetadata, organization, website, webpage, product, faqPage, graph } from '@/lib/seo';
import { plain, rich } from '@/lib/rich';

export const metadata = buildMetadata(meta.home);

const faq = [
  { q: 'How much does the service cost in Canadian dollars?', a: 'One screen costs C$39 for 3 months, C$55 for 6 months and C$75 for 12 months. The cheapest month is C$6.25, on the 12-month plan. All plans and screens sit on one page.' },
  { q: 'Can I try it before I pay?', a: 'Yes. Ask on WhatsApp, tell us your device and city, and work through the ten-minute test list.' },
  { q: 'Will hockey games be on my list?', a: 'Many are, but rights are split between several Canadian networks, and some games are exclusive to an app. The NHL notes show which is which.' },
  { q: 'Is it Surf IPTV, SurfIPTV or Surf TV?', a: 'We write Surf IPTV. People also type SurfIPTV, Surf TV or Surfi IPTV, and all of them reach surfi-ptv.ca. A separate player app has a similar name; we have no connection to it.' },
  { q: 'What if it stops working on my TV?', a: 'Write to support on WhatsApp at any hour. If a technical problem is still open after our help, the 5-day refund window applies. Our support page lists the usual faults first.' },
];

const steps = [
  { title: 'Ask for a trial', body: 'Send your device and city on WhatsApp. A login arrives as a server URL, username and password, or an M3U link.' },
  { title: 'Install a player', body: 'Use the store of your TV or stick and follow the [setup guide for your device](/setup/), which names every menu.' },
  { title: 'Run the ten checks', body: 'Open news, a game and a film at your busiest hour, using the [free trial test list](/free-trial/).' },
  { title: 'Pick your plan', body: 'Choose 3, 6 or 12 months and 1 to 3 screens on the [pricing page](/pricing/). Press Get started and WhatsApp opens with your choice.' },
];

const cardLink = { 'cut-the-cord-canada': 'Open the four-week plan', 'reliable-iptv-provider-canada': 'Open the twelve checks', 'iptv-at-the-cottage': 'Open the cottage test plan' };
const groups = ['Hockey and sports', 'National news', 'Weather', 'Films all day', 'Kids', 'French-language channels', 'International', 'On-demand series', 'Documentaries', 'Music', 'Football', 'Motorsport'];

export default function Home() {
  preloadHero(heroName);
  const data = graph(organization(), website(), webpage({ path: '/', title: meta.home.title, description: meta.home.description }), product(), faqPage(faq.map((f) => ({ q: f.q, a: plain(f.a) }))));
  return (
    <>
      <JsonLd data={data} />

      <section className="sw-hero">
        <div className="sw-hero-img"><Img name={heroName} alt={imageAlt[heroName]} sizes="100vw" priority /></div>
        <div className="sw-wrap sw-hero-inner">
          <div className="sw-hero-copy">
            <h1>Surf IPTV: hockey, news and films on every Canadian screen</h1>
            <p className="sw-hero-lead">
              Surf IPTV brings hockey, news, films and kids shows to any screen in a Canadian home, billed in Canadian dollars. The library holds 40,000+ live channels and 200,000+ movies and series in 4K, and the 12-month plan works out to C$6.25 a month.
              See the <Link href="/channels/">IPTV channels Canada households watch</Link> or <Link href="/nhl-iptv-canada/">how to prepare for game night</Link>.
            </p>
            <div className="sw-hero-actions">
              <Link className="sw-btn sw-btn--sun" href="/pricing/">See plans in CAD</Link>
              <a className="sw-btn sw-btn--ghostlight" href={waLink(wa.trial)} target="_blank" rel="noopener noreferrer"><IconChat width={20} height={20} /> Ask for a free trial</a>
            </div>
            <ul className="sw-facts">
              <li>Up to 4K</li>
              <li>1, 2 or 3 screens</li>
              <li>24/7 WhatsApp support</li>
            </ul>
          </div>
        </div>
      </section>

      <Section>
        <SectionHead title="Surf IPTV plans in Canadian dollars" intro="All plans carry the same library. You only choose the length and the number of screens that play together. Every price shown is in CAD." />
        <PricingCards idPrefix="home-plans" />
        <p className="sw-plan-foot">{rich('Unsure about screens? Open the [full plan page](/pricing/). A 5-day refund window covers faults we cannot fix, and the [feature table](/features/) lists what is in the box.')}</p>
      </Section>

      <Section alt id="planner">
        <SectionHead title="Will your internet data cap carry it?" intro="Many Canadian internet plans have a monthly data cap, and a 4K stream can use around 7 GB an hour. Set your evenings below and see the GB a month against your cap." />
        <PlannerLazy />
        <p className="sw-after-cards">{rich('Where the figures come from is on the [IPTV data usage page](/iptv-data-usage/), and the [speed each screen needs](/iptv-internet-speed-requirements/) is in the next table.')}</p>
      </Section>

      <Section>
        <SectionHead title="What a Canadian home can watch" intro="40,000+ live channels in groups, and 200,000+ movies and series on demand. The channels page explains where each group starts." />
        <GroupStrip items={groups} />
        <Figure cls="sw-figure--short" name="lone-skater-on-bright-indoor-ice-rink-with-red-line" caption="Game-night hockey is the first thing most Canadian homes test." />
        <Cards cols={3} items={[
          { icon: 'puck', title: 'Hockey and sport', body: 'Game-night channels for hockey, football, basketball and motorsport, with a [season guide for the NHL](/nhl-iptv-canada/).' },
          { icon: 'news', title: 'News and weather', body: 'National and regional news, and weather channels for the morning.' },
          { icon: 'film', title: 'Films and series', body: 'Film channels run all day, and the on-demand library starts whenever you press play.' },
          { icon: 'kids', title: 'Kids channels', body: 'Cartoons and learning shows live in a group of their own.' },
          { icon: 'globe', title: 'French-language and international channels', body: 'Channels in several languages; test the ones you need during the trial.' },
          { icon: 'tv', title: 'TV guide', body: 'A schedule grid for live channels that fills in after the first start.' },
        ]} />
        <p className="sw-after-cards">{rich('Want the detail? The [channel groups](/channels/) page explains each, and [the full feature table](/features/) lists them line by line.')}</p>
      </Section>

      <Section alt>
        <SectionHead title="Looking for SurfIPTV or Surf TV? You are in the right place" intro="Whatever way you typed it, this is the same Canadian service: one login, up to three screens, support on WhatsApp." />
        <h3>How fast must your connection be?</h3>
        <Figure cls="sw-figure--short" name="white-wifi-router-with-antennas-on-wooden-desk" caption="The router and the Wi-Fi signal matter as much as the plan speed." />
        <Table caption="The speed each screen needs" head={['Screens at once', 'Full HD', '4K']} rows={[['1 screen', '5 Mbps', '15 Mbps'], ['2 screens', '10 Mbps', '30 Mbps'], ['3 screens', '15 Mbps', '45 Mbps']]} />
        <p className="sw-after-cards">{rich('These planning figures are on the [internet speed page](/iptv-internet-speed-requirements/). Test the stream on the TV that will play it, using the [five-step buffering fix](/iptv-buffering-fix/) if it stalls.')}</p>
      </Section>

      <Section>
        <SectionHead title="From first message to first game in four steps" intro="Plan on roughly fifteen minutes per TV, counted from your first WhatsApp message." />
        <Figure cls="sw-figure--short" name="living-room-with-tv-on-white-console-and-armchair" caption="Fifteen minutes from the first message to the first channel, per TV." />
        <Steps items={steps} />
        <p className="sw-after-cards">{rich('Before paying, confirm that [your TV or box has an app](/devices/). If you would rather watch first, [request a trial on WhatsApp](wa:trial).')}</p>
      </Section>

      <Section alt>
        <div className="sw-split">
          <div>
            <h2>Why Canadian homes pick us</h2>
            <Figure cls="sw-figure--short" name="family-of-three-watching-tv-on-light-blue-sofa" caption="One login for the living room, the basement and a phone." sizes="(max-width: 720px) 92vw, 540px" />
            <ul className="sw-checks">
              {[
                'Prices in Canadian dollars, with no conversion on our side.',
                'A data planner, because many Canadian internet plans have a cap.',
                'The same login on every TV, phone and tablet, up to your plan\'s screens.',
                'Xtream Codes and M3U logins, so almost any player works.',
                'A trial on request, and a 5-day refund window if a technical fault stays unsolved.',
              ].map((t) => <li key={t}>{t}</li>)}
            </ul>
          </div>
          <div>
            <h2>Common questions</h2>
            <Faq items={faq} />
            <p className="sw-after-cards">{rich('Longer answers on devices, logins and refunds are in the [IPTV FAQ](/faq/).')}</p>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHead title="Three guides from the support team" intro="Short guides for a Canadian home, each with a table you can fill in." />
        <div className="sw-cards sw-cards--3">
          {posts.map((pt) => (
            <article key={pt.slug} className="sw-card">
              <h3>{pt.h1}</h3>
              <p>{pt.teaser}</p>
              <Link className="sw-card-link" href={`/blog/${pt.slug}/`}>{cardLink[pt.slug]}</Link>
            </article>
          ))}
        </div>
        <p className="sw-after-cards">{rich('More in our [IPTV tips for Canada](/blog/), and a step-by-step [IPTV setup guide](/setup/) for every device.')}</p>
      </Section>

      <CtaBand title="Try it on your own TV first" text="Ask for a free trial on WhatsApp and run Surf IPTV on your own TV before you pay. Or learn [who is behind it](/about/), how [reseller credits](/reseller/) work and what to do when a stream stops: see [IPTV not working](/support/)." waText={wa.trial} waLabel="Ask for a free trial" />
    </>
  );
}
