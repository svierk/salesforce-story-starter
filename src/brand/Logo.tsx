import { brand } from './brand';

/**
 * The starter's neutral mark: an open book in the brand gradient. Replace it
 * with the exact logo of the brand - as an SVG file in public/brand/ loaded
 * through asset(), so the single-file export embeds it - never a redrawing.
 */
export function Logo({ withName = true }: { withName?: boolean }) {
  return (
    <span className="logo">
      <svg className="logo-mark" viewBox="0 0 64 48" aria-hidden="true">
        <defs>
          <linearGradient id="logo-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--accent-1)" />
            <stop offset="0.55" stopColor="var(--accent-2)" />
            <stop offset="1" stopColor="var(--accent-3)" />
          </linearGradient>
        </defs>
        <path d="M4 8c10-4 19-3 28 3v34c-9-6-18-7-28-3z" fill="url(#logo-gradient)" opacity="0.55" />
        <path d="M60 8c-10-4-19-3-28 3v34c9-6 18-7 28-3z" fill="url(#logo-gradient)" />
      </svg>
      {withName && <span className="logo-name">{brand.name}</span>}
    </span>
  );
}
