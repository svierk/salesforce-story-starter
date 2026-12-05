import { useLocale, type Localized } from '../i18n';
import { CountUp, Reveal, trackPointer } from './motion';

/** Glowing cards in a grid - for reasons, pains, principles, options. */
export function Cards({ items }: { items: { icon: string; title: Localized; text: Localized }[] }) {
  const { l } = useLocale();
  return (
    <div className="cards">
      {items.map((item, i) => (
        <Reveal key={i} delay={i * 110} className="card" as="article">
          <div className="card-inner" onPointerMove={trackPointer}>
            <span className="card-icon" aria-hidden="true">
              {item.icon}
            </span>
            <h4>{l(item.title)}</h4>
            <p>{l(item.text)}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export interface Stat {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  /** Unit after the number, e.g. "releases a year". */
  unit?: Localized;
  label: Localized;
  /** Where the number comes from, short - "DORA 2024", "Fictitious client data". */
  source: Localized;
}

/** Key figures that count up when they scroll into view - each with its source. */
export function Stats({ items }: { items: Stat[] }) {
  const { l, locale } = useLocale();
  return (
    <div className="stats" style={{ '--columns': Math.min(items.length, 4) } as React.CSSProperties}>
      {items.map((item, i) => (
        <Reveal key={i} delay={i * 110} className="stat" as="article">
          <span className="stat-value">
            <CountUp
              to={item.value}
              decimals={item.decimals}
              prefix={item.prefix}
              suffix={item.suffix}
              locale={locale}
            />
            {item.unit && <small>{l(item.unit)}</small>}
          </span>
          <span className="stat-label">{l(item.label)}</span>
          <span className="stat-source">{l(item.source)}</span>
        </Reveal>
      ))}
    </div>
  );
}
