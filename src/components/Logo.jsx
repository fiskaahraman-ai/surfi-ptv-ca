// Own logo mark: two waves and a sun on an ocean-blue tile, drawn as inline SVG.
export function LogoMark({ size = 34 }) {
  return (
    <svg className="sw-mark" width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <rect width="48" height="48" rx="12" fill="#0B5D8C" />
      <path d="M6 30c5 0 5-6 10-6s5 6 10 6 5-6 10-6 5 6 6 6" fill="none" stroke="#F6F9FB" strokeWidth="4" strokeLinecap="round" />
      <path d="M6 39c5 0 5-6 10-6s5 6 10 6 5-6 10-6 5 6 6 6" fill="none" stroke="#F28C28" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="33" cy="14" r="4.5" fill="#F6F9FB" />
    </svg>
  );
}

export default function Logo() {
  return (
    <span className="sw-logo">
      <LogoMark />
      <span className="sw-logo-word">Surf <span>IPTV</span></span>
    </span>
  );
}
