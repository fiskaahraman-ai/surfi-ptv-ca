// Prices in Canadian dollars (CAD), set Dec 22 2026 after the market check in price-research.md.
// 1 screen is the base; 2 screens = x2 minus 10%; 3 screens = x3. No 1-month or 24-month plans are sold.
export const screenOptions = [1, 2, 3];

export const plans = [
  { id: '3m', months: 3, enabled: true, prices: { 1: 39, 2: 70.2, 3: 117 } },
  { id: '6m', months: 6, enabled: true, prices: { 1: 55, 2: 99, 3: 165 } },
  { id: '12m', months: 12, enabled: true, prices: { 1: 75, 2: 135, 3: 225 }, recommended: true },
];

export const activePlans = plans.filter((p) => p.enabled);

export const fmt = (n) => 'C$' + (Number.isInteger(n) ? n : n.toFixed(2));
export const perMonth = (price, months) => 'C$' + (price / months).toFixed(2);

export const included = [
  '40,000+ live channels',
  '200,000+ movies and series on demand',
  '4K and Full HD streams',
  'TV guide (EPG)',
  'Xtream Codes and M3U logins',
  '99.9% server uptime',
  '24/7 WhatsApp support',
  'Free trial on request',
  '5-day refund window for unresolved technical problems',
];
