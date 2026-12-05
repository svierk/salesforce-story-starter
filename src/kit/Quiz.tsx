import { useState } from 'react';
import { useLocale } from '../i18n';
import { confetti } from './confetti';
import { Reveal, usePrinting } from './motion';
import type { QuizContent } from './types';

/** A closing quiz, one question at a time. In print, every question with its answer. */
export function Quiz({ quiz }: { quiz: QuizContent }) {
  const { l, t } = useLocale();
  const printing = usePrinting();
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const total = quiz.questions.length;
  const done = step >= total;
  const question = quiz.questions[step];

  const pick = (option: number) => {
    if (picked !== null) return;
    setPicked(option);
    if (option === question.answer) setScore(score + 1);
  };
  const next = () => {
    setPicked(null);
    setStep(step + 1);
    if (step + 1 >= total && score >= total - 1) confetti();
  };
  const restart = () => {
    setStep(0);
    setScore(0);
    setPicked(null);
  };

  return (
    <section className="story-section story-quiz" id="quiz">
      <Reveal className="quiz">
        <p className="story-kicker">✦</p>
        <h2 className="story-title">{l(quiz.title)}</h2>
        <p className="story-intro">{l(quiz.intro)}</p>
        {printing ? (
          <ol className="quiz-print">
            {quiz.questions.map((item, i) => (
              <li key={i}>
                <h3>{l(item.question)}</h3>
                <ol type="A">
                  {item.options.map((option, j) => (
                    <li key={j} className={j === item.answer ? 'is-right' : ''}>
                      {l(option)}
                    </li>
                  ))}
                </ol>
                {item.why && (
                  <p>
                    <b>{t('answer')}:</b> {l(item.why)}
                  </p>
                )}
              </li>
            ))}
          </ol>
        ) : (
          <>
            <div className="quiz-progress" aria-hidden="true">
              <span style={{ transform: `scaleX(${Math.min(step, total) / total})` }} />
            </div>
            {done ? (
              <div className="quiz-end">
                <strong className="quiz-score">
                  {score}
                  <small>/{total}</small>
                </strong>
                <p>
                  {t('result')} · {score === total ? t('perfect') : t('good')}
                </p>
                <button type="button" className="btn" onClick={restart}>
                  {t('again')}
                </button>
              </div>
            ) : (
              <div key={step} className="quiz-card">
                <p className="quiz-count">
                  {step + 1} / {total}
                </p>
                <h3>{l(question.question)}</h3>
                <div className="quiz-options">
                  {question.options.map((option, i) => {
                    const state =
                      picked === null ? '' : i === question.answer ? 'is-right' : i === picked ? 'is-wrong' : 'is-dim';
                    return (
                      <button
                        key={i}
                        type="button"
                        className={`quiz-option ${state}`}
                        onClick={() => pick(i)}
                        disabled={picked !== null}
                      >
                        <span className="quiz-letter">{String.fromCharCode(65 + i)}</span>
                        {l(option)}
                      </button>
                    );
                  })}
                </div>
                {picked !== null && question.why && <p className="quiz-why">{l(question.why)}</p>}
                {picked !== null && (
                  <button type="button" className="btn quiz-next" onClick={next}>
                    {t('next')} →
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </Reveal>
    </section>
  );
}
