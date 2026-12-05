import { useEffect, useState } from 'react';
import { useLocale, type Localized } from '../i18n';
import { confetti } from './confetti';
import { Reveal } from './motion';

function load(key: string, length: number): boolean[] {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? '[]');
    if (Array.isArray(saved)) return Array.from({ length }, (_, i) => saved[i] === true);
  } catch {
    // storage blocked or corrupt - start empty
  }
  return Array.from({ length }, () => false);
}

/**
 * Things to try or do next, ticked off by the reader. Progress stays in the
 * browser under `storageKey` - give every checklist its own key.
 */
export function Checklist({
  storageKey,
  items
}: {
  storageKey: string;
  items: { title: Localized; text: Localized }[];
}) {
  const { l, t } = useLocale();
  const [done, setDone] = useState(() => load(storageKey, items.length));
  const count = done.filter(Boolean).length;

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(done));
    } catch {
      // see load
    }
  }, [storageKey, done]);

  const toggle = (index: number, event: React.MouseEvent) => {
    const next = done.map((value, i) => (i === index ? !value : value));
    setDone(next);
    if (next.every(Boolean) && !done.every(Boolean)) confetti(event.clientX, event.clientY);
  };

  return (
    <Reveal className="checklist">
      <div className="checklist-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${count / items.length})` }} />
      </div>
      <p className="checklist-count">
        <b>
          {count} / {items.length}
        </b>{' '}
        {t('done')}
      </p>
      <ul>
        {items.map((item, i) => (
          <li key={i}>
            <button
              type="button"
              className={`check ${done[i] ? 'is-done' : ''}`}
              aria-pressed={done[i]}
              onClick={(event) => toggle(i, event)}
            >
              <span className="check-box" aria-hidden="true">
                {done[i] ? '✓' : ''}
              </span>
              <span>
                <b>{l(item.title)}</b>
                <span className="check-text">{l(item.text)}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
