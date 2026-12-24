// Content pages rendered by src/app/[slug]/page.js. Block types: see components/Blocks.jsx.
const h2 = (x) => ({ t: 'h2', x });
const h3 = (x) => ({ t: 'h3', x });
const p = (x) => ({ t: 'p', x });
const ul = (...items) => ({ t: 'ul', items });
const ol = (...items) => ({ t: 'ol', items });
const note = (x) => ({ t: 'note', x });
const table = (caption, head, rows) => ({ t: 'table', caption, head, rows });
const cards = (cols, items) => ({ t: 'cards', cols, items });
const steps = (items) => ({ t: 'steps', items });
const faq = (items) => ({ t: 'faq', items });
const img = (name, alt, caption) => ({ t: 'img', name, alt, caption });
const home = { label: 'Home', href: '/' };

export const pages = {
  channels: {
    meta: 'channels',
    crumbs: [home, { label: 'Channels', href: '/channels/' }],
    h1: 'IPTV channels Canada: the groups and where to find them',
    lead: 'The IPTV channels Canada households ask about most are hockey, news, films and kids. Surf IPTV sorts its 40,000+ live channels into groups, so you start at the group, not at a list of tens of thousands of names.',
    sections: [
      { blocks: [
        h2('Channel groups on a Surf IPTV list'),
        p('Your player shows the groups as folders. The names below are how we describe them; each player draws them in its own style.'),
        cards(3, [
          { icon: 'puck', title: 'Hockey and sports', body: 'Game-night channels for hockey, football, basketball, baseball and motorsport. The [NHL guide](/nhl-iptv-canada/) shows how to prepare for a game.' },
          { icon: 'news', title: 'News and weather', body: 'National and regional news, plus weather channels, for the morning routine.' },
          { icon: 'film', title: 'Films and series', body: 'Film channels all day and an on-demand library of 200,000+ movies and series.' },
          { icon: 'kids', title: 'Kids channels and cartoons', body: 'Cartoons and learning shows sit in their own group, so a child can be sent to a short list.' },
          { icon: 'globe', title: 'International channels', body: 'Channels in several languages, for households that switch between them.' },
          { icon: 'tv', title: 'TV guide (EPG)', body: 'A schedule grid for live channels. It fills in a minute or two after the first start.' },
        ]),
      ] },
      { alt: true, narrow: true, blocks: [
        h2('How to check your own must-have channels'),
        p('No seller can honestly promise one exact channel from a web page, because lineups change. The check is quick and free.'),
        ol('Write down the five channels your home cannot live without.', 'Ask for a [free trial on WhatsApp](wa:trial) and send that list.', 'Open each channel in the trial, at the hour you usually watch it.', 'Choose a plan only if all five pass. The [ten-minute test list](/free-trial/) covers sound, guide and picture.'),
        img('family-of-three-watching-tv-on-light-blue-sofa', 'Family of three watching TV on a sofa, picking IPTV channels Canada households use', 'Agree the must-have channels as a household before the trial starts.'),
        h2('Where the French-language and regional channels fit'),
        p('French-language channels sit in their own group, so a Quebec household does not scroll through English news to find them. If you rely on one regional broadcaster, name it in your trial message and check it first.'),
        table('How to scan 40,000+ channels in a few minutes', ['Step', 'What to do', 'Why'], [
          ['1', 'Hide the groups you never watch in the player', 'A shorter list is faster with a remote'],
          ['2', 'Add five favourites', 'They sit at the top at game time'],
          ['3', 'Use the search box for a channel name', 'Quicker than scrolling groups'],
        ]),
        p('Need the guide to work on every channel? See the [features table](/features/) for what the TV guide covers, and [plans and prices](/pricing/) for the screens you need.'),
      ] },
    ],
    cta: { title: 'Test your five channels before you pay', text: 'Send us the list on WhatsApp and run it in a trial. Read what a [4K IPTV plan includes](/features/) while you wait.', waText: 'Hi Surf IPTV! Please start a free trial. The channels I need to test are: ', waLabel: 'Request a free trial', href: '/pricing/', hrefLabel: 'see the plans' },
  },

  features: {
    meta: 'features',
    crumbs: [home, { label: 'Features', href: '/features/' }],
    h1: '4K IPTV Canada: every feature in one table',
    lead: 'A 4K IPTV Canada plan from Surf IPTV includes the same lineup on every length: 4K and Full HD streams, a TV guide, Xtream Codes and M3U logins, and WhatsApp support at any hour. This table lists what each feature means for your evening.',
    sections: [
      { narrow: true, blocks: [
        h2('What every plan includes'),
        table('Features included in every Surf IPTV plan', ['Feature', 'What it means in a Canadian home'], [
          ['40,000+ live channels', 'Hockey, news, films, kids and international groups in one list'],
          ['200,000+ movies and series', 'On-demand titles you can start any time, not tied to a broadcast hour'],
          ['4K and Full HD streams', 'Sharp pictures where a channel offers 4K; see the [speed per screen](/iptv-internet-speed-requirements/)'],
          ['TV guide (EPG)', 'A schedule grid for live channels; some channels carry less listing data than others'],
          ['Xtream Codes and M3U logins', 'Works in most players; [which one to pick](/xtream-codes-vs-m3u/)'],
          ['99.9% server uptime', 'Our target for the servers; your own Wi-Fi is the usual weak point'],
          ['1, 2 or 3 screens', 'Count only the screens that play at the same moment; [plans in CAD](/pricing/)'],
          ['24/7 WhatsApp support', 'A person answers; send the model of your TV and what you see'],
          ['Free trial on request', 'Run it on your own TV with the [ten-minute test](/free-trial/)'],
          ['5-day refund window', 'Applies to technical problems that stay unresolved; see the [refund policy](/refund/)'],
        ]),
        img('flat-tv-on-black-console-in-bright-living-room-with-sofa', 'Flat TV on a console in a living room, ready for 4K IPTV Canada viewing'),
        h2('What a 4K label does and does not promise'),
        p('A channel only shows 4K if the broadcaster sends it in 4K. Plenty of channels are Full HD, and some older ones are standard definition. We label what we know and test the rest in the trial.'),
        h2('What the TV guide covers'),
        p('The guide fills in after the channel list loads. A channel without guide data still plays; it just shows no programme names. If a favourite channel has no guide, tell support and we will check it.'),
        note('Uptime is a target for our servers, not a promise about your home network. If a stream stalls, test the home side first with the [five-step buffering fix](/iptv-buffering-fix/).'),
      ] },
    ],
    cta: { title: 'See the features on your own TV', text: 'Ask for a free trial, then pick the [IPTV subscription Canada plan](/pricing/) that fits your screens.', waText: 'Hi Surf IPTV! I would like a free trial. My TV or device is: ', waLabel: 'Ask for a free trial' },
  },

  devices: {
    meta: 'devices',
    crumbs: [home, { label: 'Devices', href: '/devices/' }],
    h1: 'IPTV compatible devices: which screens work and what to install',
    lead: 'Almost any screen with an app store works as one of the IPTV compatible devices. Surf IPTV gives you a login; a free or paid player on the device turns it into a TV channel list. Find your device below and open its steps.',
    sections: [
      { blocks: [
        h2('Compatibility table for ten screens'),
        { t: 'devtable' },
        p('A player is the app that shows the channels. It has no channels without your login. If your TV is not in the table, an HDMI stick adds IPTV to almost any set: see [how to add IPTV with a Firestick](/setup/install-iptv-on-firestick/).'),
      ] },
      { alt: true, narrow: true, blocks: [
        img('tablet-keyboard-and-remote-on-desk-in-front-of-tv', 'Tablet, keyboard and remote on a desk, a typical setup among IPTV compatible devices'),
        img('smartphone-in-focus-with-smart-tv-in-modern-living-room', 'Smartphone in the foreground with a smart TV behind it, two of the screens that can share one login'),
        h2('How many devices can watch at once'),
        p('Your plan sets the number of screens that play together: one, two or three. You can install the player on more devices than that, but only the plan\'s number can stream at the same time. See [plans in Canadian dollars](/pricing/).'),
        h2('Which device suits which home'),
        table('Picking a device by situation', ['Situation', 'Best fit', 'Why'], [
          ['Old TV with no apps', '[Fire TV Stick](/setup/install-iptv-on-firestick/)', 'A stick adds apps through HDMI'],
          ['Newer Samsung or LG', 'App on the TV', 'No extra box on the shelf'],
          ['Apple household', '[Apple TV](/setup/install-iptv-on-apple-tv/) and iPhone', 'Same login, familiar remote'],
          ['Cottage with a small TV', 'Stick or laptop', 'Easy to pack and test first'],
        ]),
      ] },
    ],
    cta: { title: 'Not sure your device works?', text: 'Send us its make and model on WhatsApp. We will tell you the player type to use, or go to the [setup guides](/setup/).', waText: 'Hi Surf IPTV, will this device work? Make and model: ', waLabel: 'Ask about my device', href: '/setup/', hrefLabel: 'open setup guides' },
  },

  'free-trial': {
    meta: 'freeTrial',
    crumbs: [home, { label: 'Free trial', href: '/free-trial/' }],
    h1: 'Run an IPTV free trial Canada households can judge in ten minutes',
    lead: 'An IPTV free trial Canada households can trust is one you run on your own TV, on your own internet, at your own viewing hour. Message us on WhatsApp for a trial login, then work through the ten checks below.',
    sections: [
      { narrow: true, blocks: [
        h2('How to ask for your trial'),
        ol('Press the WhatsApp button on this page.', 'Send your TV or device model and the city you watch in.', 'Receive the login, then follow the [setup guide for your device](/setup/).'),
        h2('The ten-minute test list'),
        table('Ten checks, each with a pass mark', ['Check', 'How to run it', 'Pass mark'], [
          ['1. Login', 'Sign in on the first try', 'Channel list appears in under two minutes'],
          ['2. News', 'Open a news channel', 'Clear sound and no pauses for 60 seconds'],
          ['3. Hockey', 'Open a sports channel', 'Motion stays smooth when the camera pans'],
          ['4. Films', 'Open a film from on demand', 'It starts within ten seconds'],
          ['5. Kids', 'Open the kids group', 'Channels load and sound is level'],
          ['6. Guide', 'Open the TV guide', 'Programme names show on your top channels'],
          ['7. Search', 'Find a channel by name', 'Result within two taps'],
          ['8. Evening hour', 'Repeat check 2 at your busiest hour', 'Same quality as at noon'],
          ['9. Second screen', 'Open a channel on a phone', 'Plays when the first TV is also on'],
          ['10. Support', 'Send one question on WhatsApp', 'A person replies'],
        ]),
        img('friends-cheering-and-pointing-at-tv-game-on-sofa', 'Friends cheering at a game on TV during an IPTV free trial Canada test night'),
        note('Check 8 matters most. Many streams look perfect at noon and stall at 8 pm, when the whole street is online. Run the trial at your own busiest hour.'),
        h2('What happens after the trial'),
        p('Nothing happens by itself: you pay only if you choose a plan on the [pricing page](/pricing/). If a technical fault stays unresolved after you buy, the 5-day refund window applies.'),
      ] },
    ],
    cta: { title: 'Start your trial today', text: 'Send your device model and city on WhatsApp. Compare the [plans in CAD](/pricing/) while the login is on its way.', waText: 'Hi Surf IPTV! I would like a free trial. My TV or device is: ', waLabel: 'Request a free trial', href: '/support/', hrefLabel: 'fix a problem first' },
  },

  faq: {
    meta: 'faq',
    crumbs: [home, { label: 'FAQ', href: '/faq/' }],
    h1: 'IPTV FAQ for Canadian households: prices, devices and refunds',
    lead: 'This IPTV FAQ collects the questions our support team gets from Canadian homes. Each answer links to the page with the full detail. Cannot find yours? Message us on WhatsApp.',
    sections: [
      { narrow: true, blocks: [
        h2('Prices and plans'),
        faq([
          { q: 'What does a Surf IPTV plan cost in Canadian dollars?', a: 'One screen costs C$39 for 3 months, C$55 for 6 months and C$75 for 12 months. Two screens cost twice that minus 10%, and three screens cost three times. See [every price](/pricing/) on one page.' },
          { q: 'Are the prices in CAD or US dollars?', a: 'Canadian dollars. The price you see is the price you pay, with no conversion on our side. Your bank may still apply its own card fee on foreign payments.' },
          { q: 'What counts as a screen?', a: 'A screen is a device that plays at the same moment. A phone on the couch and a TV in the basement are two screens. Check [how many screens fit your home](/pricing/).' },
        ]),
        h2('Setup and devices'),
        faq([
          { q: 'Which devices does IPTV run on?', a: 'Ten kinds of screen work: a Fire TV Stick, an Android TV or Google TV, Samsung and LG sets, Apple TV, a MAG box, iPhone, Android phones, Windows PCs and Macs. The [device list](/devices/) names the app for each.' },
          { q: 'Do I need a special box?', a: 'No. A player app on a smart TV or a stick is enough. The [setup guides](/setup/) list the menu names for each device.' },
          { q: 'What is the difference between Xtream Codes and M3U?', a: 'Both are ways to sign in. Xtream Codes uses a server, a username and a password; M3U uses one link. The [comparison table](/xtream-codes-vs-m3u/) shows which to use in each app.' },
        ]),
        h2('Trial, refunds and support'),
        faq([
          { q: 'Can I try it before I pay?', a: 'Yes, ask for a trial on WhatsApp. Then follow the [ten-minute test](/free-trial/) to decide.' },
          { q: 'What if it stops working on my TV?', a: 'Write to support whenever it happens. If a technical fault cannot be fixed, the 5-day refund window applies; the [refund policy](/refund/) has the details.' },
          { q: 'Is it written Surf IPTV, SurfIPTV or Surf TV?', a: 'We write Surf IPTV. People also type SurfIPTV, Surf TV or Surfi IPTV, and all of them reach surfi-ptv.ca. A separate player app with a similar name exists; we have no connection to it.' },
        ]),
      ] },
    ],
    cta: { title: 'Still have a question?', text: 'Our team answers on WhatsApp around the clock. For faults, start with [the five common fixes](/support/).', waText: 'Hi Surf IPTV, I have a question: ', waLabel: 'Ask on WhatsApp', href: '/contact/', hrefLabel: 'contact options' },
  },

  about: {
    meta: 'about',
    crumbs: [home, { label: 'About', href: '/about/' }],
    h1: 'About the Surf IPTV support team',
    lead: 'Surf IPTV is a small team that sells IPTV subscriptions to Canadian households and answers the questions that follow. This page says how we price, how we write our guides and what you can expect from us.',
    sections: [
      { narrow: true, blocks: [
        h2('How we run the service'),
        ul('Prices are set in Canadian dollars after a look at what Canadian sellers ask, and written down in one place: the [pricing page](/pricing/).', 'Guides are written for the device in your hand, with the menu names as they appear.', 'Support is on WhatsApp at any hour. A person reads your message.'),
        h2('How the name is written'),
        p('We write Surf IPTV. People also type it as SurfIPTV, Surf TV or Surfi IPTV, and the domain is surfi-ptv.ca. A separate player app has a similar name; we are not connected to it.'),
        h2('What we will not do'),
        ul('We will not publish invented reviews, star ratings or user counts.', 'We will not tell you a channel is in your list before you have seen it in a trial.', 'We will not hide the price: the numbers on the [plans page](/pricing/) are the numbers you pay.'),
        img('woman-by-cabin-window-looking-at-snow-covered-trees', 'Woman by a cabin window in winter, the calm evening Surf IPTV support aims for'),
        p('Questions or complaints go to [support on WhatsApp](wa:general). Our [terms](/terms/), [privacy policy](/privacy/) and [refund policy](/refund/) are written in plain language.'),
      ] },
    ],
    cta: { title: 'Meet us in a trial', text: 'The easiest way to judge us is a [free trial](/free-trial/) and a question to support.', waText: 'Hi Surf IPTV, I have a question about your service: ', waLabel: 'Message the team' },
  },

  contact: {
    meta: 'contact',
    crumbs: [home, { label: 'Contact', href: '/contact/' }],
    h1: 'Reach the Surf IPTV team on WhatsApp, day or night',
    lead: 'The fastest way to reach Surf IPTV is WhatsApp, which is staffed day and night. Use the right message so we can answer in one reply.',
    sections: [
      { narrow: true, blocks: [
        h2('Which message to send'),
        table('Send this, get a faster answer', ['You want', 'Send us', 'Link'], [
          ['A free trial', 'Your device model and city', '[Request a trial](wa:trial)'],
          ['To order a plan', 'Plan length and number of screens', 'Use the buttons on [pricing](/pricing/)'],
          ['Help with a fault', 'Device, app name and what you see on screen', '[Ask for help](wa:help)'],
          ['Reseller credits', 'How many clients you expect', '[Reseller enquiry](wa:reseller)'],
        ]),
        h2('Before you write about a fault'),
        ul('Try the [five most common fixes](/support/).', 'Note the exact words of the error message.', 'Tell us when it started and whether it happens on every channel.'),
        p('We do not publish a phone number on the site; WhatsApp is our one channel, so nothing gets lost between inboxes.'),
      ] },
    ],
    cta: { title: 'Message us now', text: 'Read the [FAQ](/faq/) first if your question is about prices or devices.', waText: 'Hi Surf IPTV, I have a question: ', waLabel: 'Open WhatsApp' },
  },

  reseller: {
    meta: 'reseller',
    crumbs: [home, { label: 'Reseller', href: '/reseller/' }],
    h1: 'IPTV reseller Canada, explained credit by credit',
    lead: 'An IPTV reseller Canada buyers can trust starts with a clear unit: one credit equals one month for one client connection. Surf IPTV sells credits in Canadian dollars to people who support their own clients.',
    sections: [
      { narrow: true, blocks: [
        h2('How the credit model works'),
        table('One credit, one month, one connection', ['Client buys', 'Credits you use'], [
          ['1 screen for 3 months', '3 credits'],
          ['1 screen for 12 months', '12 credits'],
          ['2 screens for 6 months', '12 credits'],
        ]),
        p('The price list for credit packages is quoted on WhatsApp so that it matches the current lineup and your volume. Ask for it below; we answer with figures in Canadian dollars.'),
        h2('What you must handle yourself'),
        ul('Your own clients, billing and first-line support.', 'Telling clients which [player to install](/setup/) on their device.', 'Sending clients to [our refund rules](/refund/) honestly.'),
        h2('Is reselling right for you?'),
        p('If you only want IPTV for your own home, a normal [plan](/pricing/) costs less. Reselling suits people who already help friends, family or a community with their TV.'),
      ] },
    ],
    cta: { title: 'Ask for the credit price list', text: 'Tell us how many clients you expect and we send the Canadian-dollar packages. See the [FAQ](/faq/) for the basics.', waText: 'Hi Surf IPTV, I am interested in the reseller credits: ', waLabel: 'Ask for the price list' },
  },

  support: {
    meta: 'support',
    crumbs: [home, { label: 'Support', href: '/support/' }],
    h1: 'IPTV not working? Fix the five most common faults',
    lead: 'When IPTV not working is the problem, one of five faults is behind it most of the time: login, buffering, a missing guide, a frozen app or no sound. Find the symptom below and try the fix before you message us.',
    sections: [
      { narrow: true, blocks: [
        h2('Find your symptom'),
        table('Symptom, likely cause and what to do', ['What you see', 'Likely cause', 'What to do'], [
          ['Invalid login or empty list', 'A typo or a trailing space in the login', 'Retype by hand and compare with the message; see your [device guide](/setup/)'],
          ['Picture freezes or buffers', 'Home Wi-Fi or a busy hour', 'Run the [five-step buffering fix](/iptv-buffering-fix/)'],
          ['No programme names', 'The guide has not finished loading', 'Wait two minutes, then refresh the guide in the player settings'],
          ['App closes or freezes', 'Old app version or low memory on the device', 'Update the app, restart the device, clear the app cache'],
          ['Picture but no sound', 'Wrong audio track or output', 'Switch the audio track in the player and check the TV output'],
        ]),
        img('white-wifi-router-with-antennas-on-wooden-desk', 'White Wi-Fi router with antennas, often the cause when IPTV is not working'),
        h2('When to message support'),
        p('If the fix did not work after two tries, send us the device, the app and the exact message on screen. A screenshot from a second phone helps. We reply at any hour.'),
        h2('When the refund window applies'),
        p('A technical fault that stays unresolved after we have worked on it with you is covered by the 5-day refund window. The [refund policy](/refund/) lists what to send.'),
      ] },
    ],
    cta: { title: 'Fault still there?', text: 'Send the details to support. A [trial test list](/free-trial/) can also show whether the problem is the home network.', waText: 'Hi Surf IPTV, I need a hand with my setup. What I see on screen is: ', waLabel: 'Message support', href: '/faq/', hrefLabel: 'read the FAQ' },
  },

  'iptv-canada': {
    meta: 'iptvCanada',
    crumbs: [home, { label: 'IPTV Canada', href: '/iptv-canada/' }],
    h1: 'IPTV Canada: what you get, what it costs and what to check first',
    lead: 'IPTV Canada means TV delivered over your internet connection instead of a cable box. This page explains what a Canadian home gets from Surf IPTV, how the pricing in CAD works and the checks worth doing before any payment.',
    sections: [
      { blocks: [
        h2('What a Canadian home gets'),
        cards(3, [
          { icon: 'puck', title: 'Hockey and sport', body: 'A sports group built for game nights; read the [NHL notes](/nhl-iptv-canada/) first.' },
          { icon: 'film', title: 'Films and series', body: '200,000+ on-demand titles on top of the live channels.' },
          { icon: 'tv', title: 'Your own screens', body: 'One login for 1, 2 or 3 screens; [see the plans](/pricing/).' },
        ]),
      ] },
      { alt: true, narrow: true, blocks: [
        h2('What to check before you pay anyone'),
        ol('Ask for a trial and run it at your busiest hour.', 'Read the price list in full and look for fees outside it.', 'Check that support answers a question on the same day.', 'Read the refund terms and keep a copy of your message.'),
        img('cabin-living-room-with-wide-windows-on-snowy-forest', 'Cabin living room with wide windows, a quiet place to test IPTV Canada streams'),
        h2('How Canadian pricing differs'),
        p('Many IPTV sellers price in US dollars and leave the conversion to your card. We list Canadian dollars, so the number on screen is the number charged to you, before any fee your bank adds for foreign payments.'),
        table('Our prices in Canadian dollars for one screen', ['Plan', 'Price', 'Per month'], [
          ['3 months', 'C$39', 'C$13.00'],
          ['6 months', 'C$55', 'C$9.17'],
          ['12 months', 'C$75', 'C$6.25'],
        ]),
        p('Compare this with your cable bill in the [IPTV vs cable worksheet](/iptv-vs-cable-canada/), and see the [safe-seller checklist](/blog/reliable-iptv-provider-canada/).'),
      ] },
    ],
    cta: { title: 'Try IPTV Canada households use', text: 'Ask for a trial, then compare the [plans](/pricing/) with your bill.', waText: 'Hi Surf IPTV! I would like a free trial. My TV or device is: ', waLabel: 'Request a free trial' },
  },

  'nhl-iptv-canada': {
    meta: 'nhl',
    crumbs: [home, { label: 'Hockey', href: '/nhl-iptv-canada/' }],
    h1: 'NHL IPTV Canada: where the 2026-27 games air and how to prepare',
    lead: 'For NHL IPTV Canada fans the first question is which network holds a game, because rights are split between several broadcasters. The facts below come from 2026 coverage and the league. Always confirm a specific game on the network schedule.',
    sections: [
      { narrow: true, blocks: [
        h2('Who holds NHL rights in Canada this season'),
        table('Canadian NHL broadcasters, 2026-27 (checked 22 December 2026)', ['Holder', 'What it covers', 'Matters for IPTV because'], [
          ['Sportsnet (Rogers)', 'National rights on all platforms, 12 seasons from 2026-27', 'Most national games sit on its channels'],
          ['Prime Video', '27 Wednesday-night national games, English and French', 'An app, not a TV channel: a TV list may not carry it'],
          ['TSN', 'Regional rights for some teams, per reports', 'Check the team schedule before game night'],
          ['CBC', 'No longer sublicensed by Rogers', 'Do not expect Hockey Night on CBC'],
          ['RDS and TVA Sports', 'French-language coverage of Canadiens games', 'Look in the French-language group'],
        ]),
        p('The regular season runs from 29 September 2026 to 10 April 2027. Treat this table as a starting point and read the network schedule for each game.'),
        img('lone-skater-on-bright-indoor-ice-rink-with-red-line', 'Hockey player skating in an arena, the sport behind NHL IPTV Canada searches'),
        h2('What IPTV may not carry'),
        p('A game that is exclusive to a streaming app, such as a Prime Video night, comes from that service, not from a channel list. If a game you want is exclusive to an app, watch it in the app and use your IPTV list for the rest.'),
      ] },
      { alt: true, narrow: true, blocks: [
        h2('Game-night checklist'),
        img('iptv-hockey-night-pre-game-checklist', 'Checklist card of four things to do before a hockey game starts'),
        ul('Open the channel ten minutes before puck drop and check the sound.', 'Pause large downloads on other devices at home.', 'Add the sports channels to favourites in your player.', 'Keep a phone on mobile data as a fallback.'),
        p('For the home-side test, use the [buffering test order](/iptv-buffering-fix/), and see the [speed each screen needs](/iptv-internet-speed-requirements/).'),
        img('youth-hockey-team-cheering-together-at-the-rink', 'Youth hockey team cheering together at the rink'),
      ] },
    ],
    cta: { title: 'Test it on a game night', text: 'Ask for a trial and run it on a real game. Then pick a [plan](/pricing/).', waText: 'Hi Surf IPTV! I would like a free trial for hockey nights. My device is: ', waLabel: 'Request a game-night trial', href: '/channels/', hrefLabel: 'see channel groups' },
  },

  'iptv-vs-cable-canada': {
    meta: 'cable',
    crumbs: [home, { label: 'IPTV vs cable', href: '/iptv-vs-cable-canada/' }],
    h1: 'Put your own cable bill beside the IPTV vs cable Canada numbers',
    lead: 'The IPTV vs cable Canada question comes down to your own numbers. Enter what you pay each month for TV, and the worksheet below shows a year of that bill beside a year of a Surf IPTV plan.',
    sections: [
      { narrow: true, blocks: [
        h2('Worksheet: a year of cable against a year of IPTV'),
        { t: 'worksheet' },
        h2('What the worksheet leaves out'),
        ul('Internet is not included on either side. IPTV needs a connection; your cable bill may bundle one.', 'Cable boxes, extra receivers and taxes can sit outside the monthly figure; add them to your bill line.', 'Contract terms differ. Check yours before you cancel.'),
        img('family-of-three-watching-tv-on-light-blue-sofa', 'Family of three on a sofa weighing IPTV vs cable Canada costs together'),
        h2('The safe way to switch'),
        p('Do not cancel cable first. Follow the [four-week plan to cut the cord](/blog/cut-the-cord-canada/): trial, overlap, data check, then cancel.'),
        table('What to compare besides price', ['Question', 'Cable', 'IPTV with Surf IPTV'], [
          ['How many screens at once?', 'One per box', '1, 2 or 3 per plan; [prices](/pricing/)'],
          ['What if it fails?', 'Call the provider', 'WhatsApp support, 5-day refund for unresolved faults'],
          ['Do I need a special box?', 'Yes, rented', 'No, an app or a stick'],
        ]),
      ] },
    ],
    cta: { title: 'Run the numbers on a trial first', text: 'A [free trial](/free-trial/) costs nothing and shows whether IPTV fits your evenings.', waText: 'Hi Surf IPTV! I would like a free trial. My TV or device is: ', waLabel: 'Request a free trial', href: '/pricing/', hrefLabel: 'see the plans' },
  },

  'iptv-buffering-fix': {
    meta: 'buffering',
    crumbs: [home, { label: 'Buffering fix', href: '/iptv-buffering-fix/' }],
    h1: 'IPTV buffering fix: five tests that find the cause',
    lead: 'An IPTV buffering fix works best as a test, not a guess. Run the five steps in order on the device that stalls, and you will know whether the cause is speed, Wi-Fi, one channel, the app or the router.',
    sections: [
      { narrow: true, blocks: [
        h2('Five tests, in this order'),
        steps([
          { title: 'Run a speed test on the same device', body: 'Do it on the TV or stick that stalls. Compare the result with the [speed per screen table](/iptv-internet-speed-requirements/).' },
          { title: 'Swap Wi-Fi for a cable or move to 5 GHz', body: 'If the picture is smooth on a cable, the cause is the Wi-Fi signal, not the service.' },
          { title: 'Try a channel from another group', body: 'If only one channel stalls, tell support the channel name. Other channels are fine.' },
          { title: 'Restart the player app', body: 'Close it fully and reopen. Clear its cache if the app offers it.' },
          { title: 'Restart the router', body: 'Unplug it for thirty seconds. Pause other downloads while you test.' },
        ]),
        img('iptv-buffering-test-order-checklist', 'Checklist card with the order of tests for an IPTV buffering fix at home'),
        h2('Read the pattern'),
        table('What the pattern says', ['Pattern', 'Most likely cause'], [
          ['Stalls only at your busiest hour', 'Home network or street congestion'],
          ['Stalls on one device, not on others', 'That device or its Wi-Fi'],
          ['Stalls on one channel only', 'The channel; report it to support'],
          ['Stalls everywhere, every hour', 'Speed too low for the screen count'],
        ]),
        p('Still stuck? Message [support with the results of the five steps](wa:help). They are the first thing we ask for.'),
      ] },
    ],
    cta: { title: 'Send us your test results', text: 'Include the device, the speed result and the pattern. More fixes are on the [support page](/support/).', waText: 'Hi Surf IPTV, I need a hand with my setup. What I see on screen is: ', waLabel: 'Message support', href: '/setup/', hrefLabel: 'device guides' },
  },

  'xtream-codes-vs-m3u': {
    meta: 'xtream',
    crumbs: [home, { label: 'Xtream Codes vs M3U', href: '/xtream-codes-vs-m3u/' }],
    h1: 'Xtream Codes vs M3U in plain terms, with a table by app type',
    lead: 'Xtream Codes vs M3U is a question of how your player signs in. Xtream Codes uses a server address, a username and a password. M3U uses one long link to a playlist. Surf IPTV gives you both, so pick the one your app asks for.',
    sections: [
      { narrow: true, blocks: [
        h2('The two logins side by side'),
        table('Xtream Codes against M3U', ['', 'Xtream Codes', 'M3U link'], [
          ['What you enter', 'Server URL, username, password', 'One link'],
          ['Typing effort', 'Three short fields', 'Paste once'],
          ['Guide and VOD', 'Usually loads with the login', 'Depends on the app'],
          ['Typical players', 'Dedicated IPTV apps', 'VLC and simple players'],
          ['Best for', 'TVs and sticks', 'Computers, quick tests']
        ]),
        img('man-in-grey-sweater-using-laptop-on-light-sofa', 'Man using a laptop on a sofa to try an M3U link, a basic Xtream Codes vs M3U test'),
        h2('How to choose'),
        ul('If the app has an Xtream Codes option, use it: the guide and on-demand library load together.', 'If the app only takes a link, use M3U.', 'On a computer with VLC, use the M3U link; see [IPTV on a Windows PC](/setup/iptv-on-windows-pc/).'),
        p('An M3U link is a text file of entries, and an Xtream login is a set of credentials that the server turns into lists. Both come from us. Ask on [WhatsApp](wa:help) if you need the other one.'),
      ] },
    ],
    cta: { title: 'Need the other login?', text: 'Tell support which app you use. Find your steps in the [setup guides](/setup/).', waText: 'Hi Surf IPTV, I need a hand with my setup. What I see on screen is: ', waLabel: 'Ask for a login type' },
  },

  'iptv-internet-speed-requirements': {
    meta: 'speed',
    crumbs: [home, { label: 'Speed requirements', href: '/iptv-internet-speed-requirements/' }],
    h1: 'IPTV internet speed requirements: Mbps per screen',
    lead: 'The IPTV internet speed requirements for a home are the sum of what each screen needs at the same time. Use 5 Mbps per Full HD stream and 15 Mbps per 4K stream as a safe planning figure, and then test on the same TV.',
    sections: [
      { narrow: true, blocks: [
        h2('Mbps per screen'),
        table('Planning figures for the screens in your plan', ['Screens at once', 'Full HD', '4K'], [
          ['1 screen', '5 Mbps', '15 Mbps'],
          ['2 screens', '10 Mbps', '30 Mbps'],
          ['3 screens', '15 Mbps', '45 Mbps'],
        ]),
        note('The 5 and 15 Mbps figures are the ones Netflix publishes for HD and Ultra HD streams. They are a sensible yardstick for any stream, not a measurement of ours.'),
        img('white-wifi-router-with-antennas-on-wooden-desk', 'Wi-Fi router on a desk, the starting point for IPTV internet speed requirements'),
        h2('Leave headroom'),
        p('Add 25% on top of the table for other devices that use the connection at the same time. A household that streams on 2 screens in Full HD and has a laptop online should aim for at least 15 Mbps.'),
        h2('How to test'),
        ol('Run a speed test on the device that will play the stream.', 'Test at your busiest hour, not at noon.', 'Compare with the table. If the result is under the figure, try a cable or the [buffering fix](/iptv-buffering-fix/).'),
        p('On a capped plan, speed is only half of it. The [data usage planner](/iptv-data-usage/) turns hours and quality into GB a month.'),
      ] },
    ],
    cta: { title: 'Not sure your speed is enough?', text: 'Send us your test result. We will tell you which [plan size](/pricing/) your connection can carry.', waText: 'Hi Surf IPTV, I have a question about your plans: ', waLabel: 'Send my speed result' },
  },

  'iptv-data-usage': {
    meta: 'data',
    crumbs: [home, { label: 'Data planner', href: '/iptv-data-usage/' }],
    h1: 'IPTV data usage planner: GB per month against your cap',
    lead: 'IPTV data usage adds up fast on a capped internet plan: a single 4K stream can use around 7 GB an hour. Set your hours, screens and picture quality below to see the GB a month, and how close that comes to your cap.',
    sections: [
      { narrow: true, blocks: [
        h2('Plan your monthly data'),
        { t: 'planner' },
        p('The planner multiplies hours, screens, days and GB per hour. It is an estimate: your player may use less, because streams adapt to speed.'),
        h2('Where the GB-per-hour numbers come from'),
        table('Maximum data use per hour on a high setting', ['Quality', 'GB per hour'], [
          ['Standard definition', '1 GB'],
          ['Full HD', '3 GB'],
          ['4K', '7 GB'],
        ]),
        note('These are the upper limits Netflix lists in its Help Center for a high data setting. We use them as a planning ceiling for IPTV; your real use is often lower.'),
        img('cottage-room-with-window-seat-and-wooden-beams', 'Cottage room with a window seat, where IPTV data usage and caps matter'),
        h2('How to stay under the cap'),
        ul('Set the player to Full HD instead of 4K on small screens.', 'Use one screen for the evening game, not three.', 'Ask your internet provider about a bigger cap before a long weekend of hockey.'),
        p('For the cottage case, read [IPTV at the cottage](/blog/iptv-at-the-cottage/), and check the [speed per screen](/iptv-internet-speed-requirements/) as well.'),
      ] },
    ],
    cta: { title: 'Run the planner, then try a trial', text: 'A trial shows your real data use. Compare [plan sizes](/pricing/) with the screens you picked above.', waText: 'Hi Surf IPTV! I would like a free trial. My TV or device is: ', waLabel: 'Request a free trial' },
  },

  terms: {
    meta: 'terms',
    crumbs: [home, { label: 'Terms of service', href: '/terms/' }],
    h1: 'Terms of service',
    lead: 'These terms explain what a Surf IPTV subscription covers and what we ask of customers. Last updated 22 December 2026.',
    sections: [{ narrow: true, blocks: [
      h2('The service'),
      p('A subscription gives you a login for the number of screens and the period you paid for. The login is for your household and is not to be shared outside it.'),
      h2('Payment and renewal'),
      p('Prices are in Canadian dollars as shown on the [pricing page](/pricing/). A plan does not renew by itself: you decide when to buy again.'),
      h2('Support and refunds'),
      p('Support is available on WhatsApp. A 5-day refund window applies to technical problems that stay unresolved, as set out in the [refund policy](/refund/).'),
      h2('Acceptable use'),
      ul('Do not resell or share your login without a reseller arrangement.', 'Do not use the service in a way that harms our servers or other customers.', 'Follow the laws that apply to you in Canada.'),
      h2('Changes'),
      p('We may update these terms. The date at the top shows the latest change. Questions go to [support](/contact/).'),
    ] }],
  },
  privacy: {
    meta: 'privacy',
    crumbs: [home, { label: 'Privacy policy', href: '/privacy/' }],
    h1: 'Privacy policy',
    lead: 'This policy says what Surf IPTV collects and why. Last updated 22 December 2026.',
    sections: [{ narrow: true, blocks: [
      h2('What we collect'),
      ul('The messages you send us on WhatsApp, including your device model and plan choice.', 'Basic technical data your browser sends to any website.'),
      h2('Why we keep it'),
      p('We use it to set up your login, give support and keep records of orders. We do not sell it.'),
      h2('How long we keep it'),
      p('We keep order and support messages for as long as your subscription runs and a reasonable time after.'),
      h2('Your choices'),
      p('You can ask us on [WhatsApp](wa:general) to delete your messages or tell you what we hold. Read the [terms](/terms/) too.'),
    ] }],
  },
  refund: {
    meta: 'refund',
    crumbs: [home, { label: 'Refund policy', href: '/refund/' }],
    h1: 'Refund policy',
    lead: 'A 5-day refund window applies when a technical fault stays unresolved. Last updated 22 December 2026.',
    sections: [{ narrow: true, blocks: [
      h2('What is covered'),
      p('If the service does not work on your device and we cannot fix it with you within 5 days of your purchase, you can ask for a refund.'),
      h2('How to claim'),
      ol('Message support on [WhatsApp](wa:help) within the 5 days.', 'Tell us the device, the app and what you see.', 'Work through the fixes we suggest; most faults end here.'),
      h2('What is not covered'),
      p('Problems caused by your home internet or device settings that you choose not to fix are not covered. Check the [five-step buffering test](/iptv-buffering-fix/) first.'),
    ] }],
  },
  dmca: {
    meta: 'dmca',
    crumbs: [home, { label: 'DMCA', href: '/dmca/' }],
    h1: 'DMCA and copyright notices',
    lead: 'If you hold rights in content and believe it is wrongly shown through our service, write to us. Last updated 22 December 2026.',
    sections: [{ narrow: true, blocks: [
      h2('What to include'),
      ul('Your name and contact details.', 'A description of the work and where it appears.', 'A statement that you act for the rights holder.'),
      h2('Where to send it'),
      p('Message us through [WhatsApp](wa:general) and we will give you an address for the full notice. We review every notice and reply.'),
      h2('Related pages'),
      p('See our [terms of service](/terms/) and [privacy policy](/privacy/).'),
    ] }],
  },
};

pages.setup = {
  meta: 'setup',
  crumbs: [{ label: 'Home', href: '/' }, { label: 'Setup', href: '/setup/' }],
  h1: 'Find your device and open its steps in this IPTV setup guide',
  lead: 'This IPTV setup guide has one page per device, each with the menu names as they appear on screen, a picture of the path and a table of fixes. Pick your device below. All ten work with the same Surf IPTV login.',
  sections: [
    { blocks: [{ t: 'h2', x: 'Ten devices, ten step-by-step guides' }, { t: 'hub' }] },
    { alt: true, narrow: true, blocks: [
      { t: 'h2', x: 'Before you open a guide' },
      { t: 'ol', items: ['Ask for a [free trial or order a plan](/pricing/) so you have a login.', 'Check [which logins your player takes](/xtream-codes-vs-m3u/).', 'Make sure the device is online and [fast enough for your screens](/iptv-internet-speed-requirements/).'] },
      { t: 'p', x: 'Stuck on a step? The [five common fixes](/support/) cover most faults, and our team answers on [WhatsApp](wa:help).' },
    ] },
  ],
  cta: { title: 'Which guide should I follow?', text: 'Tell us your device model on WhatsApp. See also the [list of devices](/devices/) that work.', waText: 'Hi Surf IPTV, I need a hand with my setup. What I see on screen is: ', waLabel: 'Ask which guide to use' },
};
