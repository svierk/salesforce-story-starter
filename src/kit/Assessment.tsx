import { useState } from 'react';
import { useLocale, type Localized } from '../i18n';
import { Reveal } from './motion';

export interface AssessmentDimension {
  name: Localized;
  /** One description per level, lowest first - the same number for every dimension. */
  levels: Localized[];
}

export interface AssessmentBand {
  /** Lowest average level (1-based) for this band. */
  from: number;
  title: Localized;
  text: Localized;
}

/**
 * A self-check: the reader places themselves on a level per dimension and gets
 * a band with what it means. Nothing is stored or sent.
 */
export function Assessment({
  dimensions,
  levelNames,
  bands
}: {
  dimensions: AssessmentDimension[];
  levelNames: Localized[];
  bands: AssessmentBand[];
}) {
  const { l, locale } = useLocale();
  const [picked, setPicked] = useState(() => dimensions.map(() => 1));
  const average = picked.reduce((sum, level) => sum + level, 0) / picked.length;
  const band = [...bands].sort((a, b) => b.from - a.from).find((item) => average >= item.from) ?? bands[0];
  const max = levelNames.length;

  return (
    <Reveal className="assess">
      <div className="assess-rows">
        {dimensions.map((dimension, d) => (
          <div key={d} className="assess-row">
            <span className="assess-name">{l(dimension.name)}</span>
            <div className="assess-levels" role="group" aria-label={l(dimension.name)}>
              {levelNames.map((name, level) => (
                <button
                  key={level}
                  type="button"
                  aria-pressed={picked[d] === level + 1}
                  onClick={() => setPicked(picked.map((value, i) => (i === d ? level + 1 : value)))}
                >
                  {l(name)}
                </button>
              ))}
            </div>
            <p className="assess-text">{l(dimension.levels[picked[d] - 1])}</p>
          </div>
        ))}
      </div>
      <div className="assess-result" aria-live="polite">
        <div className="assess-meter" aria-hidden="true">
          <span style={{ transform: `scaleX(${(average - 1) / (max - 1)})` }} />
        </div>
        <strong className="assess-score">
          {average.toLocaleString(locale, { maximumFractionDigits: 1 })}
          <small> / {max}</small>
        </strong>
        <h4>{l(band.title)}</h4>
        <p>{l(band.text)}</p>
      </div>
    </Reveal>
  );
}
