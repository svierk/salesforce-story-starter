import { useState } from 'react';
import { useLocale, type Localized } from '../i18n';
import { Reveal, usePrinting } from './motion';

export interface Step {
  title: Localized;
  /** Short line under the title, e.g. a period ("Month 1-2") or a role. */
  meta?: Localized;
  text: Localized;
  /** Points shown when the step is open. */
  points?: Localized[];
}

/**
 * A sequence - a process, a pipeline, a roadmap. Every step opens its detail;
 * in print all of them are open.
 */
export function Steps({ steps }: { steps: Step[] }) {
  const { l } = useLocale();
  const printing = usePrinting();
  const [open, setOpen] = useState(0);

  return (
    <Reveal className="steps" as="div">
      <ol className="steps-track" style={{ '--count': steps.length } as React.CSSProperties}>
        {steps.map((step, i) => (
          <li key={i} className={i === open ? 'is-open' : i < open ? 'is-past' : ''}>
            <button type="button" aria-expanded={i === open} onClick={() => setOpen(i)}>
              <span className="steps-num">{i + 1}</span>
              <span className="steps-title">{l(step.title)}</span>
              {step.meta && <span className="steps-meta">{l(step.meta)}</span>}
            </button>
          </li>
        ))}
      </ol>
      {(printing ? steps : [steps[open]]).map((step) => (
        <div key={printing ? l(step.title) : open} className="steps-detail">
          <h4>{l(step.title)}</h4>
          <p>{l(step.text)}</p>
          {step.points && (
            <ul>
              {step.points.map((point, i) => (
                <li key={i}>{l(point)}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </Reveal>
  );
}
