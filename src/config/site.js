// Central site facts. Only confirmed facts live here (playbook section 4).
export const site = {
  name: 'Surf IPTV',
  url: 'https://www.surfi-ptv.ca',
  domain: 'surfi-ptv.ca',
  alternateNames: ['SurfIPTV', 'Surf TV', 'Surfi IPTV', 'surf iptv canada'],
  tagline: 'IPTV for Canadian homes, priced in Canadian dollars',
  whatsapp: '212753936672', // used only inside wa.me links, never shown as text
  published: '2026-12-22',
  updated: '2026-12-22',
  facts: {
    channels: '40,000+',
    vod: '200,000+',
    uptime: '99.9%',
    refundDays: 5,
    lowestMonthly: 'C$6.25',
  },
};

export const waLink = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const wa = {
  trial: 'Hi Surf IPTV! I would like a free trial. My TV or device is: ',
  help: 'Hi Surf IPTV, I need a hand with my setup. What I see on screen is: ',
  general: 'Hi Surf IPTV, I have a question about your plans: ',
  reseller: 'Hi Surf IPTV, I am interested in the reseller credits: ',
};

export const nav = {
  main: [
    { href: '/pricing/', label: 'Plans' },
    { href: '/channels/', label: 'Channels' },
    { href: '/nhl-iptv-canada/', label: 'Hockey' },
    { href: '/setup/', label: 'Setup' },
    { href: '/iptv-data-usage/', label: 'Data planner' },
    { href: '/support/', label: 'Help' },
  ],
  more: [
    { href: '/features/', label: 'Features' },
    { href: '/devices/', label: 'Devices' },
    { href: '/free-trial/', label: 'Free trial' },
    { href: '/faq/', label: 'FAQ' },
    { href: '/blog/', label: 'Blog' },
    { href: '/reseller/', label: 'Reseller' },
    { href: '/about/', label: 'About' },
    { href: '/contact/', label: 'Contact' },
  ],
  policies: [
    { href: '/terms/', label: 'Terms of service' },
    { href: '/privacy/', label: 'Privacy policy' },
    { href: '/refund/', label: 'Refund policy' },
    { href: '/dmca/', label: 'DMCA' },
  ],
};
