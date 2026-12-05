import { Assessment } from '../../kit/Assessment';
import { Calculator } from '../../kit/Calculator';
import { Cards, Stats } from '../../kit/Cards';
import { FilterMap } from '../../kit/FilterMap';
import { Disclaimer, Part, Section } from '../../kit/Section';
import { Steps } from '../../kit/Steps';
import { StoryPage } from '../../kit/StoryPage';
import { tags } from '../../kit/tags';
import {
  businessCase,
  chapter,
  chapters,
  computeCase,
  euros,
  hero,
  insight,
  next,
  roadmap,
  selfcheck,
  situation,
  sources
} from './content';

export const id = 'larkspur-pov';

/** A point of view: situation, insight, recommendation - with a self-check and a business case. */
export default function Story() {
  return (
    <StoryPage id={id} hero={hero} chapters={chapters} sources={sources}>
      <Section id="situation" kicker={situation.kicker} title={chapter('situation').title} intro={situation.intro}>
        <Part tags={[tags.situation, tags.speed]} title={situation.figuresTitle}>
          <Stats items={situation.figures} />
          <Disclaimer kind="fictitious" />
        </Part>
        <Part tags={[tags.situation]} title={situation.painsTitle} intro={situation.painsIntro}>
          <FilterMap groups={situation.groups} items={situation.pains} />
        </Part>
      </Section>

      <Section id="insight" kicker={insight.kicker} title={chapter('insight').title} intro={insight.intro}>
        <Part tags={[tags.insight, tags.speed, tags.quality]} title={insight.cardsTitle}>
          <Cards items={insight.cards} />
        </Part>
      </Section>

      <Section id="selfcheck" kicker={selfcheck.kicker} title={chapter('selfcheck').title} intro={selfcheck.intro}>
        <Part tags={[tags.insight]} title={selfcheck.title}>
          <Assessment dimensions={selfcheck.dimensions} levelNames={selfcheck.levelNames} bands={selfcheck.bands} />
        </Part>
      </Section>

      <Section id="case" kicker={businessCase.kicker} title={chapter('case').title} intro={businessCase.intro}>
        <Part tags={[tags.recommendation, tags.economy]} title={businessCase.title}>
          <Calculator
            inputs={businessCase.inputs}
            levers={businessCase.levers}
            compute={computeCase}
            format={euros}
            resultLabel={businessCase.resultLabel}
            baselineLabel={businessCase.baselineLabel}
            savedLabel={businessCase.savedLabel}
            assumptions={businessCase.assumptions}
          />
        </Part>
      </Section>

      <Section id="roadmap" kicker={roadmap.kicker} title={chapter('roadmap').title} intro={roadmap.intro}>
        <Part tags={[tags.recommendation]} title={roadmap.title}>
          <Steps steps={roadmap.steps} />
        </Part>
      </Section>

      <Section id="next" kicker={next.kicker} title={chapter('next').title} intro={next.intro}>
        <Part tags={[tags.recommendation]} title={next.title}>
          <Cards items={next.cards} />
        </Part>
      </Section>
    </StoryPage>
  );
}
