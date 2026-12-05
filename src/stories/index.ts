import devopsBasics from './devops-basics';
import larkspurPov from './larkspur-pov';
import type { Story } from './types';

/**
 * Every story of this repository, in the order of the home page. Add a story
 * by copying a sample folder, renaming its id and adding it here. When the
 * repository holds a single story, the home page opens it directly.
 */
export const stories: Story[] = [larkspurPov, devopsBasics];

export type { Story, StoryKind } from './types';
