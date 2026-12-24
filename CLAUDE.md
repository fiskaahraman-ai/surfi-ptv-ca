# surfi-ptv.ca: new project

- Status: **new project**, built by the domain pipeline (see ../../CLAUDE.md).
- Brand (domain without extension): **surfi-ptv**. Write it as a readable brand name (for example "exampleiptv" becomes "Example IPTV") and use exactly that spelling everywhere, and as the <Brand> argument of qa-check.
- Domain: **surfi-ptv.ca**. Canonical URL: **https://www.surfi-ptv.ca** (always www, playbook §13).
- WhatsApp number: **+212753936672** (wa.me link: https://wa.me/212753936672). Never show the number as visible text (QA rule); use it only in WhatsApp links.
- Number given on 2026-12-22 from numbers.md.
- Movie & series posters section: **YES, as a small horizontal auto-scrolling strip** (about 75% of sites have it, so they don't all look alike).
- Images: mix freely from the whole pool (C:\pr\aagent atoumiotn\images and all its subfolders, C:\pr\aagent atoumiotn\design-library, the public/ image folders of the projects in C:\pr\aagent atoumiotn\bases and C:\pr\aagent atoumiotn\finished-sites), a mix no other site has; be creative in the design.
- Channel/player screenshots: a horizontal scrolling strip with smaller images (never a big grid), lightbox on click.
- Training file: C:\pr\aagent atoumiotn\IPTV-SITE-PLAYBOOK.md
- Pipeline folder (<PIPELINE_DIR>): C:\pr\aagent atoumiotn

## Batch of 7 (owner, 2026-12-22): assignment by the main session
- **Focus keyword (home):** surf iptv
- **Brand keyword:** surf iptv
- **Secondary keywords / brand variants:** research the variants (surfiptv, surf iptv canada, surf tv, surfi iptv...). Map every variant in keyword-map.md. Variants never in titles, H1s or metas; they go in H2s, body, one FAQ, alt text and schema alternateName, naturally.
- **Country / language / currency:** Canada (given by the owner). English (en-CA), Canadian spelling (colour, favourite, centre, cheque), prices in CAD.
- **Owner note:** Owner note: "rank in Canada; strong meta title". The home title and meta must be the strongest of the batch for Canadian buyers (CAD price, Canadian channels/sports).
- **Site type:** seller. **Page minimum:** 30 indexable pages (rule 12). Blog: exactly 3 articles.
- **Prices:** CAD: research the Canadian IPTV market (top sellers, CAD prices, 3/6/12 months, 1/2/3 screens), set competitive but not the cheapest prices, log sources and reasoning in price-research.md.
- **Search Console owner:** fiskaousama@gmail.com
- **Hero (rule 7, DESIGN-ARCHETYPES row 11):** type **A animated hero image**; layout: full-bleed photo, text CENTRED with the 2 buttons side by side, small facts row under them; effect: slow zoom (scale 1.00 -> 1.06 over ~20 s) starting after first paint + soft text fade-in; off under prefers-reduced-motion and Save-Data. Media from the owner's library first (images\, C:\pr\websits copies), Pexels/Unsplash only if nothing fits; never a hero already in hero-used.md.
- **Theme (reserved in design-used.md):** LIGHT page: cool white #F6F9FB (alt #EAF1F5), main ocean blue #0B5D8C, accent sunset orange #F28C28 (small use). Hero photo gets a soft dark overlay so the white text reads. Fonts: Epilogue (headings) + Nunito Sans (body).
- **Marketing DNA:** draft it yourself after the competitor research (MARKETING-DNA.md), check the registry so no other site (this batch included: surfi-ptv.ca, primo-iptv.us, ontario-iptv.shop, bossiptv4k.us, voisiptv.vip, fluxiptv.vip, digiwaveiptv.net) shares audience + promise + voice, write it here and append the registry row. Own title pattern (MARKETING-DNA §6), unlike every other site.
- **Images:** never use files whose names carry another brand (e.g. "Primo IPTV ...", "Dream4k", "Trendyscreen", "Genova", "Flash4k"): their source is another seller. One site per image (images-used.md + dHash).

## Build notes (builder, Dec 22 2026)
- Brand keyword: surf iptv
- Brand spelling: **Surf IPTV** (surf-iptv.com is a player app and surfiptv.com a small M3U shop, both spaced with IPTV; no relation). Variants SurfIPTV, Surf TV, Surfi IPTV, surf iptv canada only in one home H2, one FAQ, the About name sentence, alt text and schema alternateName.
- Country Canada, en-CA, CAD. French (fr-CA) pages not built: no evidence of demand for the brand in French (see RESEARCH-SUMMARY.md c).
- Pages: 33 indexable (home, 19 content pages, 10 device guides, 3 blog posts) plus 4 noindex legal pages.
- Marketing DNA: audience Canadian cord-cutters and hockey households under a data cap; promise: hockey nights and everything else on one CAD plan from C$6.25 a month, with a planner that checks the data cap first; enemy: cable bills, stacked sports apps, blackouts, data-cap surprises; voice: straight-talking neighbour, short sentences, Canadian spelling; signature element: DataPlanner (home) with the CableWorksheet (IPTV vs cable page). Registry rows appended in MARKETING-DNA.md sections 5, 6 and 7.
- Title pattern: home "Brand, hook" with commas and no separator; inner pages "Keyword: hook" without the brand; the meta carries the brand. qa-check runs with --title-brand-optional.
- Hero: type A animated image, full-bleed Pexels 6557544, text centred, two buttons side by side, small facts row; CSS slow zoom 1.00 to 1.06 over about 20 s after first paint, off under prefers-reduced-motion and Save-Data; separate phone crop. Signature techniques: (1) CSS hero zoom, (2) CSS-only radio switch for the plan cards (no client JS; the earlier ViewTransition was dropped for speed).
- Class prefix sw-. Images: 20 real Pexels photos plus 24 self-drawn diagrams (scripts/diagrams.mjs), logged in image-sources.md.
- Pricing buttons: "Get started" (featured plan solid, others outline), no WhatsApp word or icon, still opens WhatsApp with the plan's message.
- Every indexable page ends with a "More about <keyword>" block (src/components/KeepReading.jsx, link graph in src/data/related.js).
- Docs: RESEARCH-SUMMARY.md, competitor-gap.md, keyword-map.md, internal-links.md, seo-keywords.md, snippets.md, price-research.md, image-sources.md; facts in C:\pr\aagent atoumiotn\research-notes\surfi-ptv-ca.md.

## Deploy (2026-12-24)
Deployed by file upload: `node scripts/vercel-deploy.mjs surfi-ptv-ca --files` (the Vercel GitHub link is missing). For updates: rebuild, run the gates, commit and push here, then `node scripts/vercel-deploy.mjs surfi-ptv-ca --files --redeploy`. A git push alone does not deploy.
