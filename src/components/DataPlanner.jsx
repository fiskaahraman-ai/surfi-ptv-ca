'use client';
import { useState } from 'react';

// Signature element: monthly data estimate for a household against its internet data cap.
// GB per hour values are rough planning figures (see the page for the source and the caveats).
const QUALITY = [
  { id: 'sd', label: 'Standard definition', gb: 1 },
  { id: 'hd', label: 'Full HD', gb: 3 },
  { id: '4k', label: '4K', gb: 7 },
];
const CAPS = [
  { v: 0, label: 'No cap (unlimited)' },
  { v: 300, label: '300 GB' },
  { v: 500, label: '500 GB' },
  { v: 1000, label: '1 TB (1,000 GB)' },
];

export default function DataPlanner() {
  const [hours, setHours] = useState(4);
  const [screens, setScreens] = useState(2);
  const [q, setQ] = useState('hd');
  const [cap, setCap] = useState(500);
  const [other, setOther] = useState(150);

  const gbh = QUALITY.find((x) => x.id === q).gb;
  const iptv = Math.round(hours * screens * gbh * 30);
  const total = iptv + other;
  const pct = cap ? Math.round((total / cap) * 100) : null;
  const status = !cap ? 'ok' : pct <= 70 ? 'ok' : pct <= 100 ? 'warn' : 'over';
  const msg = { ok: 'Comfortably inside your cap.', warn: 'Inside the cap, but with little room for guests or updates.', over: 'Over the cap. Lower the quality, the hours or the screens, or ask your internet provider about a bigger cap.' }[status];

  return (
    <form className="sw-planner" onSubmit={(e) => e.preventDefault()} aria-label="Monthly data planner">
      <div className="sw-planner-grid">
        <label>Hours of IPTV per screen per day
          <input type="range" min="1" max="12" value={hours} onChange={(e) => setHours(+e.target.value)} />
          <output>{hours} {hours === 1 ? 'hour' : 'hours'}</output>
        </label>
        <label>Screens playing at the same time
          <select value={screens} onChange={(e) => setScreens(+e.target.value)}>
            <option value="1">1 screen</option>
            <option value="2">2 screens</option>
            <option value="3">3 screens</option>
          </select>
        </label>
        <label>Picture quality
          <select value={q} onChange={(e) => setQ(e.target.value)}>
            {QUALITY.map((x) => <option key={x.id} value={x.id}>{x.label} (about {x.gb} GB an hour)</option>)}
          </select>
        </label>
        <label>Your monthly internet data cap
          <select value={cap} onChange={(e) => setCap(+e.target.value)}>
            {CAPS.map((x) => <option key={x.v} value={x.v}>{x.label}</option>)}
          </select>
        </label>
        <label>Other use in the house (GB a month)
          <input type="number" min="0" max="3000" step="10" value={other} onChange={(e) => setOther(Math.max(0, +e.target.value || 0))} />
        </label>
      </div>
      <div className={`sw-planner-out is-${status}`} role="status" aria-live="polite">
        <p className="sw-planner-big"><span>{iptv.toLocaleString('en-CA')} GB</span> of IPTV a month</p>
        <p>With {other.toLocaleString('en-CA')} GB of other use, the house adds up to <strong>{total.toLocaleString('en-CA')} GB</strong>{pct !== null ? `, which is ${pct}% of a ${cap.toLocaleString('en-CA')} GB cap` : ''}. {msg}</p>
      </div>
    </form>
  );
}
