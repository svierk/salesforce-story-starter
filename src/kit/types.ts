import type { Localized } from '../i18n';

/** The opening screen of a story. */
export interface Hero {
  eyebrow: Localized;
  /** The title in two lines; the second one is set in the brand gradient. */
  titleA: Localized;
  titleB: Localized;
  lead: Localized;
  /** Short facts as chips, e.g. "≈ 10 min", "For all roles". */
  meta: Localized[];
}

/** A chapter of a story; its id is the section anchor: #<story>/<id>. */
export interface Chapter {
  id: string;
  title: Localized;
  /** Label in the chapter navigation. */
  short: Localized;
}

/** A source behind a claim. `accessed` as YYYY-MM-DD: when it was last checked. */
export interface Source {
  label: string;
  url: string;
  accessed: string;
}

export interface QuizContent {
  title: Localized;
  intro: Localized;
  questions: { question: Localized; options: Localized[]; answer: number; why?: Localized }[];
}

/** Colour of a tag: the three brand accents or a signal. */
export type Tone = 'accent-1' | 'accent-2' | 'accent-3' | 'positive' | 'warning' | 'negative';

/** A label above a part, e.g. "Understand", "Insight", "Economy". */
export interface Tag {
  label: Localized;
  tone: Tone;
  /** Outlined instead of filled - for a second dimension such as a lens. */
  outline?: boolean;
}
