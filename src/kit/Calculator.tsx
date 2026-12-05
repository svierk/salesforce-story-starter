import { useState } from 'react';
import { useLocale, type Locale, type Localized } from '../i18n';
import { Disclaimer } from './Section';
import { Reveal } from './motion';

export interface CalculatorInput {
  id: string;
  label: Localized;
  min: number;
  max: number;
  step: number;
  /** Starting value - the case the text around the calculator talks about. */
  value: number;
}

export interface CalculatorLever {
  id: string;
  label: Localized;
}

export interface CalculatorResult {
  /** The value with the levers that are switched on. */
  total: number;
  /** The same case without any lever. */
  baseline: number;
  /** Optional split of the total, shown as a bar. */
  parts?: { label: Localized; value: number }[];
}

/**
 * A business case to play with: sliders for the inputs, switches for the
 * levers, the result against the baseline. Keep the formula in the story's
 * content next to its assumptions, so text, calculator and tests agree.
 */
export function Calculator({
  inputs,
  levers,
  compute,
  format,
  resultLabel,
  baselineLabel,
  savedLabel,
  assumptions
}: {
  inputs: CalculatorInput[];
  levers: CalculatorLever[];
  compute: (values: Record<string, number>, on: Record<string, boolean>) => CalculatorResult;
  format: (value: number, locale: Locale) => string;
  resultLabel: Localized;
  baselineLabel: Localized;
  savedLabel: Localized;
  /** The assumptions behind the formula, in plain words. */
  assumptions: Localized;
}) {
  const { l, locale } = useLocale();
  const [values, setValues] = useState(() => Object.fromEntries(inputs.map((input) => [input.id, input.value])));
  const [on, setOn] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(levers.map((lever) => [lever.id, false]))
  );
  const result = compute(values, on);
  const saved = result.baseline > 0 ? Math.round((1 - result.total / result.baseline) * 100) : 0;
  const partsTotal = result.parts?.reduce((sum, part) => sum + part.value, 0) ?? 0;

  return (
    <Reveal className="calc">
      <div className="calc-inputs">
        {inputs.map((input) => (
          <label className="calc-range" key={input.id}>
            <span>
              {l(input.label)} <b>{values[input.id].toLocaleString(locale)}</b>
            </span>
            <input
              type="range"
              name={input.id}
              min={input.min}
              max={input.max}
              step={input.step}
              value={values[input.id]}
              onChange={(event) => setValues({ ...values, [input.id]: Number(event.target.value) })}
            />
          </label>
        ))}
        <div className="calc-toggles">
          {levers.map((lever) => (
            <button
              key={lever.id}
              type="button"
              className={`calc-toggle ${on[lever.id] ? 'is-on' : ''}`}
              aria-pressed={on[lever.id]}
              onClick={() => setOn({ ...on, [lever.id]: !on[lever.id] })}
            >
              <span className="switch" aria-hidden="true" />
              {l(lever.label)}
            </button>
          ))}
        </div>
      </div>
      <div className="calc-result" aria-live="polite">
        <span className="calc-label">{l(resultLabel)}</span>
        <strong key={Math.round(result.total)} className="calc-total">
          {format(result.total, locale)}
        </strong>
        {saved > 0 && (
          <p className="calc-saved">
            <s>{format(result.baseline, locale)}</s> {l(baselineLabel)} · <b>−{saved} %</b> {l(savedLabel)}
          </p>
        )}
        {result.parts && partsTotal > 0 && (
          <>
            <div className="calc-split" aria-hidden="true">
              {result.parts.map((part, i) => (
                <span key={i} style={{ flexGrow: part.value }} />
              ))}
            </div>
            <ul className="calc-legend">
              {result.parts.map((part, i) => (
                <li key={i}>
                  {l(part.label)} <b>{format(part.value, locale)}</b>
                </li>
              ))}
            </ul>
          </>
        )}
        <Disclaimer kind="illustrative" text={assumptions} />
      </div>
    </Reveal>
  );
}
