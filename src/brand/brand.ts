import type { Localized } from '../i18n';

/**
 * Everything brand-specific in one place. Swap these values, the tokens in
 * theme.css and the mark in Logo.tsx to rebrand - the kit and the stories read
 * colours, font and names from here only.
 */
export const brand = {
  /** Shown next to the logo and in the browser tab. */
  name: 'Story Starter',
  /** Second line in the header, e.g. a practice, a team or a client. */
  context: { en: 'Enablement & points of view', de: 'Enablement & Points of View' } as Localized,
  /** Home page title above the list of stories. */
  homeTitle: { en: 'Stories', de: 'Stories' } as Localized,
  homeLead: {
    en: 'Interactive explainers, points of view and training modules - each one a page to read and try out, shared as one file or a PDF.',
    de: 'Interaktive Explainer, Points of View und Trainingsmodule - jede Seite zum Lesen und Ausprobieren, geteilt als eine Datei oder als PDF.'
  } as Localized,
  footer: {
    en: 'Sample content with a fictitious client. Built with the Salesforce Story Starter.',
    de: 'Beispielinhalte mit einem fiktiven Kunden. Gebaut mit dem Salesforce Story Starter.'
  } as Localized
};
