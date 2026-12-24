// Image registry. Sources live in assets/source: real Pexels photos (free commercial licence, copied, cropped, re-encoded)
// and self-drawn step diagrams (scripts/diagrams.mjs). scripts/images.mjs writes public/img and src/data/image-manifest.json.
import { diagrams } from './diagrams.js';

const photo = (name, id, alt, extra = {}) => ({ name, source: `p${id}.jpg`, alt, ...extra });

export const photos = [
  {
    name: 'two-men-watching-hockey-game-on-living-room-tv', source: 'p6557544.jpg', hero: true, quality: 62,
    alt: 'Two men on a sofa pointing at a hockey game on the TV during a Surf IPTV evening',
    desktop: { cut: { left: 0, top: 760, width: 2400, height: 1350 }, widths: [1280, 1600, 1920] },
    phone: { cut: { left: 300, top: 560, width: 1800, height: 1800 }, widths: [480, 720, 960] },
  },
  photo('family-of-three-watching-tv-on-light-blue-sofa', 12788649, 'A family of three watching TV together on a light blue sofa', { cut: { left: 0, top: 800, width: 1400, height: 933 } }),
  photo('friends-cheering-and-pointing-at-tv-game-on-sofa', 23495473, 'Friends on a sofa cheering and pointing at the TV during a game'),
  photo('cabin-living-room-with-wide-windows-on-snowy-forest', 35426273, 'Cabin living room with wide windows onto a snowy pine forest', { position: 'centre' }),
  photo('cottage-room-with-window-seat-and-wooden-beams', 5816563, 'Cottage room with a window seat, wooden beams and winter light', { position: 'centre' }),
  photo('woman-by-cabin-window-looking-at-snow-covered-trees', 35404827, 'Woman sitting by a cabin window looking out at snow-covered trees', { position: 'centre' }),
  photo('lone-skater-on-bright-indoor-ice-rink-with-red-line', 8975011, 'Hockey player skating alone across a bright indoor ice rink', { cut: { left: 160, top: 1070, width: 1200, height: 800 } }),
  photo('youth-hockey-team-cheering-together-at-the-rink', 8973426, 'Youth hockey team cheering together at the rink'),
  photo('white-wifi-router-with-antennas-on-wooden-desk', 32698507, 'White Wi-Fi router with antennas on a wooden desk'),
  photo('flat-tv-on-black-console-in-bright-living-room-with-sofa', 41380030, 'Flat TV on a black console in a bright living room with a pale blue sofa', { position: 'centre' }),
  photo('hand-holding-tv-remote-pointed-at-screen-evening', 7400908, 'Hand pointing a TV remote at a blurred screen in the evening', { position: 'centre' }),
  photo('tablet-keyboard-and-remote-on-desk-in-front-of-tv', 29606737, 'Tablet, keyboard and TV remote on a desk in front of a TV with purple light'),
  photo('flat-tv-on-wooden-slat-wall-above-media-console', 14614673, 'Flat TV mounted on a wooden slat wall above a low media console'),
  photo('tv-remote-with-scroll-wheel-and-app-buttons-close-up', 5207507, 'Close-up of a TV remote with a scroll wheel and app shortcut buttons'),
  photo('living-room-with-tv-on-white-console-and-armchair', 39338464, 'Living room with a TV on a white console, a blue armchair and two speakers'),
  photo('large-wall-tv-above-wooden-bench-in-bright-room', 6020432, 'Large wall-mounted TV above a wooden bench in a bright room'),
  photo('woman-with-glasses-reading-red-smartphone-on-sofa', 6589018, 'Woman with glasses looking at a red smartphone on a sofa', { position: 'north' }),
  photo('young-man-on-blue-sofa-holding-phone-near-tv', 3811814, 'Young man on a blue sofa holding a phone in front of a TV'),
  photo('man-in-grey-sweater-using-laptop-on-light-sofa', 3771789, 'Man in a grey sweater using a laptop on a light sofa'),
  photo('cozy-living-room-with-tv-remote-resting-on-grey-sofa', 38466607, 'TV remote resting on a grey sofa in a cosy living room before an Android TV setup', { position: 'centre', widths: [480, 800, 1000] }),
  photo('wall-tv-above-floating-beige-cabinet-in-modern-living-room', 6527054, 'Wall-mounted TV above a floating beige cabinet in a modern living room', { position: 'centre' }),
  photo('hand-holding-smartphone-with-streaming-apps-in-front-of-tv', 35490407, 'Hand holding a smartphone with streaming apps in front of a TV', { position: 'centre' }),
  photo('hands-typing-on-laptop-keyboard-indoors-in-natural-light', 36175215, 'Hands typing the M3U link on a laptop keyboard in natural light', { position: 'centre' }),
  photo('smartphone-in-focus-with-smart-tv-in-modern-living-room', 35490296, 'Smartphone in focus with a smart TV behind it in a modern living room', { position: 'centre' }),
  photo('silver-laptop-with-lit-screen-on-wooden-desk', 56759, 'Silver laptop with a lit screen on a wooden desk'),
];

export const images = [
  ...photos,
  ...diagrams.map((d) => ({ name: d.name, source: `${d.name}.png`, alt: d.alt.replace(/, (?=[^,]*$)/, ' and ').replace(/, /g, ' then ').replace(/: /, ' from '), ratio: [1600, 840], widths: [640, 960, 1280], position: 'centre', quality: 80 })),
];

export const imageAlt = Object.fromEntries(images.map((i) => [i.name, i.alt]));
export const heroName = photos[0].name;
