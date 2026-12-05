import { Cards } from '../../kit/Cards';
import { Checklist } from '../../kit/Checklist';
import { Compare } from '../../kit/Compare';
import { FilterMap } from '../../kit/FilterMap';
import { Part, Section } from '../../kit/Section';
import { Steps } from '../../kit/Steps';
import { StoryPage } from '../../kit/StoryPage';
import { tags } from '../../kit/tags';
import { chapter, chapters, flow, hero, measure, quiz, sources, tryIt, why } from './content';

export const id = 'devops-basics';

/** A training module: every chapter answers "Understand" and "Apply". */
export default function Story() {
  return (
    <StoryPage id={id} hero={hero} chapters={chapters} quiz={quiz} sources={sources}>
      <Section id="why" kicker={why.kicker} title={chapter('why').title} intro={why.intro}>
        <Part tags={[tags.understand, tags.quality]} title={why.compareTitle} intro={why.compareIntro}>
          <Compare examples={why.examples} noteLabel={why.noteLabel} />
        </Part>
      </Section>

      <Section id="flow" kicker={flow.kicker} title={chapter('flow').title} intro={flow.intro}>
        <Part tags={[tags.understand, tags.speed]} title={flow.stepsTitle} intro={flow.stepsIntro}>
          <Steps steps={flow.steps} />
        </Part>
        <Part tags={[tags.apply]} title={flow.mapTitle} intro={flow.mapIntro}>
          <FilterMap groups={flow.groups} items={flow.practices} />
        </Part>
      </Section>

      <Section id="measure" kicker={measure.kicker} title={chapter('measure').title} intro={measure.intro}>
        <Part tags={[tags.understand, tags.speed, tags.quality]} title={measure.keysTitle}>
          <Cards items={measure.keys} />
        </Part>
      </Section>

      <Section id="try" kicker={tryIt.kicker} title={chapter('try').title} intro={tryIt.intro}>
        <Part tags={[tags.apply]} title={tryIt.checklistTitle}>
          <Checklist storageKey={`${id}-checklist`} items={tryIt.items} />
        </Part>
      </Section>
    </StoryPage>
  );
}
