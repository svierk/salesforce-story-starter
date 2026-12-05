import { useLocale } from '../i18n';
import type { Source } from './types';

/** The sources behind the story's claims, each with the date it was last checked. */
export function Sources({ sources }: { sources: Source[] }) {
  const { t, locale } = useLocale();
  const date = (iso: string) =>
    new Date(`${iso}T12:00:00`).toLocaleDateString(locale, { year: 'numeric', month: 'short', day: 'numeric' });
  return (
    <footer className="story-sources" id="sources">
      <h2>{t('sources')}</h2>
      <ol>
        {sources.map((source) => (
          <li key={source.url}>
            <a href={source.url} target="_blank" rel="noreferrer">
              {source.label}
            </a>
            <span className="source-date">
              {' '}
              · {t('accessed')} {date(source.accessed)}
            </span>
          </li>
        ))}
      </ol>
    </footer>
  );
}
