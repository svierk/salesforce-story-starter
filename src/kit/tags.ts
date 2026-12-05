import type { Tag } from './types';

/**
 * Tags that structure a story. A training module answers "Understand" and
 * "Apply" in every chapter; a point of view walks from the situation through
 * an insight to a recommendation. Lenses are a second dimension, outlined.
 * Add your own - a tag is just a label and a tone.
 */
export const tags = {
  understand: { label: { en: 'Understand', de: 'Verstehen' }, tone: 'accent-1' },
  apply: { label: { en: 'Apply', de: 'Anwenden' }, tone: 'accent-3' },
  situation: { label: { en: 'Situation', de: 'Ausgangslage' }, tone: 'accent-1' },
  insight: { label: { en: 'Insight', de: 'Erkenntnis' }, tone: 'accent-2' },
  recommendation: { label: { en: 'Recommendation', de: 'Empfehlung' }, tone: 'accent-3' },
  quality: { label: { en: 'Quality', de: 'Qualität' }, tone: 'positive', outline: true },
  speed: { label: { en: 'Speed', de: 'Tempo' }, tone: 'accent-2', outline: true },
  economy: { label: { en: 'Economy', de: 'Ökonomie' }, tone: 'warning', outline: true },
  risk: { label: { en: 'Risk', de: 'Risiko' }, tone: 'negative', outline: true }
} satisfies Record<string, Tag>;
