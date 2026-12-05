import { useState } from 'react';
import { useLocale, type Localized } from '../i18n';
import { Reveal, usePrinting } from './motion';

export interface CompareExample {
  name: Localized;
  before: Localized;
  after: Localized;
  /** What the change means, or what stays the same - shown under the comparison. */
  note?: Localized;
}

/**
 * Before and after, side by side, with a slider between them - one tab per
 * example. The side that gets narrow fades out instead of cutting its text.
 */
export function Compare({ examples, noteLabel }: { examples: CompareExample[]; noteLabel?: Localized }) {
  const { l, t } = useLocale();
  const printing = usePrinting();
  const [index, setIndex] = useState(0);
  const [position, setPosition] = useState(50);
  const example = examples[index];

  if (printing) {
    return (
      <div className="compare-print">
        {examples.map((item, i) => (
          <div key={i} className="compare-print-row">
            <h4>{l(item.name)}</h4>
            <p>
              <b>{t('before')}:</b> {l(item.before)}
            </p>
            <p>
              <b>{t('after')}:</b> {l(item.after)}
            </p>
            {item.note && <p className="muted">{l(item.note)}</p>}
          </div>
        ))}
      </div>
    );
  }

  return (
    <Reveal className="compare-wrap">
      <div className="compare-tabs" role="tablist">
        {examples.map((item, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === index}
            onClick={() => {
              setIndex(i);
              setPosition(50);
            }}
          >
            {l(item.name)}
          </button>
        ))}
      </div>
      <div key={index} className="compare">
        <div
          className="compare-side compare-before"
          style={{ flexBasis: `${position}%`, opacity: position < 18 ? 0 : 1 }}
        >
          <span className="compare-label">{t('before')}</span>
          <p>{l(example.before)}</p>
        </div>
        <div
          className="compare-side compare-after"
          style={{ flexBasis: `${100 - position}%`, opacity: position > 82 ? 0 : 1 }}
        >
          <span className="compare-label">✦ {t('after')}</span>
          <p>{l(example.after)}</p>
        </div>
        <span className="compare-handle" aria-hidden="true" style={{ left: `${position}%` }} />
        <input
          type="range"
          min={0}
          max={100}
          value={position}
          aria-label={`${t('before')} / ${t('after')}`}
          onChange={(event) => setPosition(Number(event.target.value))}
        />
      </div>
      {example.note && (
        <p key={`note-${index}`} className="compare-note">
          {noteLabel && <span>{l(noteLabel)}</span>}
          {l(example.note)}
        </p>
      )}
    </Reveal>
  );
}
