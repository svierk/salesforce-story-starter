import type { Story } from '../types';
import StoryComponent, { id } from './Story';

const story: Story = {
  id,
  kind: 'pov',
  title: {
    en: 'Larkspur Mobility: from release weekends to releases on demand',
    de: 'Larkspur Mobility: vom Release-Wochenende zum Release auf Abruf'
  },
  summary: {
    en: 'A point of view for a fictitious client: the situation, what the research says, a self-check, a business case to play with and a six-month roadmap.',
    de: 'Ein Point of View für einen fiktiven Kunden: die Ausgangslage, was die Forschung sagt, ein Selbstcheck, ein Business Case zum Ausprobieren und eine Roadmap über sechs Monate.'
  },
  meta: [
    { en: '≈ 8 min read', de: '≈ 8 Min. Lesezeit' },
    { en: '6 chapters', de: '6 Kapitel' }
  ],
  component: StoryComponent
};

export default story;
