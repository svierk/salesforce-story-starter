import type { Story } from '../types';
import StoryComponent, { id } from './Story';

const story: Story = {
  id,
  kind: 'training',
  title: { en: 'Salesforce DevOps in 10 minutes', de: 'Salesforce DevOps in 10 Minuten' },
  summary: {
    en: 'A short training module: why source control, the five steps from branch to production, the four keys - and one thing to try this week.',
    de: 'Ein kurzes Trainingsmodul: warum Source Control, die fünf Schritte vom Branch bis zur Produktion, die vier Kennzahlen - und eine Sache zum Ausprobieren.'
  },
  meta: [
    { en: '≈ 10 min', de: '≈ 10 Min.' },
    { en: '4 chapters + quiz', de: '4 Kapitel + Quiz' }
  ],
  component: StoryComponent
};

export default story;
