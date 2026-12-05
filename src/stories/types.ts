import type { ComponentType } from 'react';
import type { Localized } from '../i18n';

/** What a story is for - shown as a tag on the home page. */
export type StoryKind = 'training' | 'pov' | 'bid' | 'preRead';

/** A story in the registry: one page with chapters, reached at #<id>. */
export interface Story {
  id: string;
  kind: StoryKind;
  title: Localized;
  summary: Localized;
  /** Short facts for the card, e.g. "≈ 10 min", "5 chapters". */
  meta: Localized[];
  component: ComponentType;
}
