import PricingCards from '@/components/PricingCards';
import JsonLd from '@/components/JsonLd';
import { Figure } from '@/components/Blocks';
import KeepReading from '@/components/KeepReading';
import Img from '@/components/Img';
import { PageHead, Section, SectionHead, CtaBand } from '@/components/Shell';
import { Table } from '@/components/Blocks';
import { meta } from '@/data/meta';
import { buildMetadata, organization, website, webpage, breadcrumb, product, graph } from '@/lib/seo';
import { rich } from '@/lib/rich';

export const metadata = buildMetadata(meta.pricing);
const crumbs = [{ label: 'Home', href: '/' }, { label: 'Plans', href: '/pricing/' }];

const perMonthRows = [
  ['3 months', 'C$13.00', 'C$23.40', 'C$39.00'],
  ['6 months', 'C$9.17', 'C$16.50', 'C$27.50'],
  ['12 months', 'C$6.25', 'C$11.25', 'C$18.75'],
];

export default function PricingPage() {
  const data = graph(organization(), website(), webpage({ path: '/pricing/', title: meta.pricing.title, description: meta.pricing.description }), breadcrumb(crumbs), product());
  return (
    <>
      <JsonLd data={data} />
      <PageHead crumbs={crumbs} h1="IPTV subscription Canada: plans in CAD for 1 to 3 screens" lead="No matter which IPTV subscription Canada buyers choose here, the library is the same. Live TV runs to 40,000+ channels, and 4K movies and series add 200,000+ titles on demand. You choose 3, 6 or 12 months and then how many screens play together. The cheapest month is C$6.25: the 12-month plan on one screen, in Canadian dollars." />
      <Section>
        <SectionHead title="How many screens play at once in your home?" intro="Tap 1, 2 or 3 above the cards and every price changes with it. Two screens are priced at double the one-screen figure less 10%, and three screens at triple." />
        <PricingCards idPrefix="plans" />
      </Section>
      <Section alt>
        <div className="sw-prose sw-narrow">
          <h2>What a month costs on each plan</h2>
          <p>Each plan divided by its months, so you can compare lengths and screen counts side by side.</p>
          <Table caption="Monthly equivalent in Canadian dollars" head={['Plan', '1 screen', '2 screens', '3 screens']} rows={perMonthRows} />
          <Img name="family-of-three-watching-tv-on-light-blue-sofa" alt="Family on a sofa choosing between IPTV subscription Canada plan sizes" sizes="(max-width: 720px) 92vw, 760px" />
          <Figure cls="sw-figure--short" name="flat-tv-on-black-console-in-bright-living-room-with-sofa" alt="Flat TV and sofa in a bright room, a screen to count before choosing a plan size" caption="Count the screens that play together before you pick a plan." />
          <h2>Before you order</h2>
          <ul className="sw-list">
            <li>{rich('Count the screens that play together, not every TV in the house; the [screen count in your household](/devices/) is what sets the price.')}</li>
            <li>{rich('Check your connection with the [speed per screen](/iptv-internet-speed-requirements/) and, on a capped plan, the [data usage planner](/iptv-data-usage/).')}</li>
            <li>{rich('Test first: [ask for a free trial](/free-trial/) and run the ten checks on your own TV.')}</li>
            <li>{rich('See how a plan compares with your bill in the [IPTV vs cable worksheet](/iptv-vs-cable-canada/).')}</li>
            <li>{rich('Know what you get: [every feature in one table](/features/) and [the channel groups](/channels/).')}</li>
          </ul>
          <Figure cls="sw-figure--short" name="friends-cheering-and-pointing-at-tv-game-on-sofa" alt="Friends cheering at a game on a sofa, the evening a plan is bought for" caption="Pick the plan for the busiest evening, not the quietest." />
          <h2>Refunds and payment</h2>
          <p>{rich('A 5-day refund window covers any technical problem we cannot solve. The [refund policy](/refund/) shows how to claim it, and the [FAQ](/faq/) answers questions about screens and payment. Selling to clients of your own? See [reseller credits](/reseller/).')}</p>
        </div>
      </Section>
      <KeepReading path="/pricing/" kw={meta.pricing.kw} />
      <CtaBand title="Ready to order?" text="Tap Get started under a plan and a WhatsApp chat opens with that plan written out. A person replies at any hour." waText="Hi Surf IPTV, I have a question about your plans: " waLabel="Ask before you order" href="/free-trial/" hrefLabel="try the trial first" />
    </>
  );
}
