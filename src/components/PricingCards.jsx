import { activePlans, screenOptions, fmt, perMonth, included } from '@/config/pricing';
import { waLink } from '@/config/site';
import { IconCheck } from './Icons';

// Server-rendered plan cards. The 1/2/3-screens switch is a CSS-only radio group: the checked radio shows the matching
// grid (see .sw-plans rules in globals.css), so no client JavaScript is needed for the cards.
const base3 = (screens) => activePlans.find((p) => p.months === 3).prices[screens];
const unit = (n) => (n === 1 ? 'screen' : 'screens');

export default function PricingCards({ idPrefix = 'plans' }) {
  return (
    <div className="sw-plans">
      {screenOptions.map((n) => (
        <input key={n} type="radio" className="sw-radio" name={`${idPrefix}-screens`} id={`${idPrefix}-s${n}`} defaultChecked={n === 1} aria-label={`${n} ${unit(n)} at the same time`} />
      ))}
      <div className="sw-switch-row">
        <p className="sw-switch-label">Screens playing at the same time</p>
        <div className="sw-switch">
          {screenOptions.map((n) => (
            <label key={n} htmlFor={`${idPrefix}-s${n}`} className="sw-switch-opt">{n} {unit(n)}</label>
          ))}
        </div>
      </div>
      {screenOptions.map((screens) => (
        <div key={screens} className={`sw-plan-grid sw-g${screens}`}>
          {activePlans.map((p) => {
            const price = p.prices[screens];
            const full = base3(screens) * (p.months / 3);
            const saving = p.months === 3 ? 0 : Math.round((1 - price / full) * 100);
            const discountSave = screens === 2 ? p.prices[1] * 2 - price : 0;
            const msg = `Hi Surf IPTV! I would like the ${p.months}-month plan for ${screens} ${unit(screens)} (${fmt(price)}).`;
            return (
              <article key={p.id} className={`sw-plan${p.recommended ? ' sw-pick' : ''}`}>
                <div className="sw-plan-head">
                  <h3>{p.months} months of IPTV</h3>
                  {p.recommended && <span className="sw-badge">Best value</span>}
                </div>
                <p className="sw-plan-price"><span>{fmt(price)}</span> CAD in total</p>
                <p className="sw-plan-month">{perMonth(price, p.months)} a month</p>
                <p className="sw-plan-note">
                  {saving > 0 ? `${saving}% lower per month than the 3-month plan` : 'The shortest plan, same lineup'}
                  {discountSave > 0 ? `. 10% off for 2 screens: you keep ${fmt(discountSave)}` : ''}
                </p>
                <ul className="sw-plan-list">
                  <li><IconCheck width={18} height={18} />{screens} {unit(screens)} at once</li>
                  {included.map((t) => <li key={t}><IconCheck width={18} height={18} />{t}</li>)}
                </ul>
                <a className={`sw-btn ${p.recommended ? 'sw-btn--solid' : 'sw-btn--outline'}`} href={waLink(msg)} target="_blank" rel="noopener noreferrer">Get started</a>
              </article>
            );
          })}
        </div>
      ))}
    </div>
  );
}
