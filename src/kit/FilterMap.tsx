import { useState } from 'react';
import { useLocale, type Localized } from '../i18n';
import { Reveal } from './motion';
import type { Tone } from './types';

export interface MapGroup {
  id: string;
  label: Localized;
  tone: Tone;
}

/**
 * A map of many small items in groups - pains, capabilities, use cases. A
 * filter dims the groups that are not selected, so the whole stays in view.
 */
export function FilterMap({
  groups,
  items
}: {
  groups: MapGroup[];
  items: { group: string; icon: string; label: Localized }[];
}) {
  const { l, t } = useLocale();
  const [filter, setFilter] = useState('all');
  const tone = (id: string) => groups.find((group) => group.id === id)?.tone ?? 'accent-1';

  return (
    <Reveal className="map">
      <div className="map-filter" role="group">
        {[{ id: 'all', label: { en: t('all') }, tone: 'accent-2' as Tone }, ...groups].map((group) => (
          <button
            key={group.id}
            type="button"
            className={`tone-${group.tone}`}
            aria-pressed={filter === group.id}
            onClick={() => setFilter(group.id)}
          >
            {l(group.label)}
          </button>
        ))}
      </div>
      <div className="map-grid">
        {items.map((item, i) => (
          <span
            key={i}
            className={`map-tile tone-${tone(item.group)} ${filter !== 'all' && filter !== item.group ? 'is-dim' : ''}`}
            style={{ '--i': i } as React.CSSProperties}
          >
            <span className="map-icon" aria-hidden="true">
              {item.icon}
            </span>
            {l(item.label)}
          </span>
        ))}
      </div>
    </Reveal>
  );
}
