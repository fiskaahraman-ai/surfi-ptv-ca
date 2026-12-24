'use client';
import { useState } from 'react';
import { activePlans, fmt } from '@/config/pricing';

// Signature companion: compare a year of the visitor's own TV bill with one year of each Surf IPTV plan.
export default function CableWorksheet() {
  const [bill, setBill] = useState(110);
  const [screens, setScreens] = useState(1);
  const yearCable = Math.round(bill * 12);
  const yearOf = (p) => Math.round((p.prices[screens] / p.months) * 12 * 100) / 100;
  const best = activePlans.find((p) => p.months === 12);
  const diff = Math.round((yearCable - yearOf(best)) * 100) / 100;
  return (
    <form className="sw-planner" onSubmit={(e) => e.preventDefault()} aria-label="Cable bill worksheet">
      <div className="sw-planner-grid">
        <label>Your monthly TV bill in CAD, before internet
          <input type="number" min="0" max="500" step="1" value={bill} onChange={(e) => setBill(Math.max(0, +e.target.value || 0))} />
        </label>
        <label>Screens you need at the same time
          <select value={screens} onChange={(e) => setScreens(+e.target.value)}>
            <option value="1">1 screen</option>
            <option value="2">2 screens</option>
            <option value="3">3 screens</option>
          </select>
        </label>
      </div>
      <div className="sw-planner-out is-ok" role="status" aria-live="polite">
        <p className="sw-planner-big"><span>{fmt(yearCable)}</span> a year on your bill</p>
        <ul className="sw-planner-list">
          {activePlans.map((p) => (
            <li key={p.id}>{p.months}-month plan, {screens} {screens === 1 ? 'screen' : 'screens'}: {fmt(p.prices[screens])} for {p.months} months, which is {fmt(yearOf(p))} over a year</li>
          ))}
        </ul>
        <p>{diff > 0 ? `On the 12-month plan the gap is ${fmt(diff)} a year in favour of IPTV, before you add the internet that both options need.` : 'At this bill the 12-month plan costs more than your cable. Check what your bill includes before you decide.'}</p>
      </div>
    </form>
  );
}
