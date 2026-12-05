import type { ReactNode } from 'react';
import { useLocale, type Localized } from '../i18n';
import { Reveal } from './motion';
import type { Tag } from './types';

/** A chapter of a story: anchor, kicker, big title, intro. */
export function Section({
  id,
  kicker,
  title,
  intro,
  children
}: {
  id: string;
  kicker: Localized;
  title: Localized;
  intro: Localized;
  children: ReactNode;
}) {
  const { l } = useLocale();
  return (
    <section id={id} className={`story-section story-${id}`}>
      <Reveal>
        <p className="story-kicker">{l(kicker)}</p>
        <h2 className="story-title">{l(title)}</h2>
        <p className="story-intro">{l(intro)}</p>
      </Reveal>
      {children}
    </section>
  );
}

export function TagChip({ tag }: { tag: Tag }) {
  const { l } = useLocale();
  return <span className={`tag tone-${tag.tone} ${tag.outline ? 'is-outline' : ''}`}>{l(tag.label)}</span>;
}

/** A part of a chapter with its tags, e.g. Understand · Economy, a subtitle and an intro. */
export function Part({
  tags = [],
  title,
  intro,
  children
}: {
  tags?: Tag[];
  title: Localized;
  intro?: Localized;
  children: ReactNode;
}) {
  const { l } = useLocale();
  return (
    <div className="part">
      <Reveal>
        {tags.length > 0 && (
          <div className="part-tags">
            {tags.map((tag, i) => (
              <TagChip key={i} tag={tag} />
            ))}
          </div>
        )}
        <h3 className="story-subtitle">{l(title)}</h3>
        {intro && <p className="part-intro">{l(intro)}</p>}
      </Reveal>
      {children}
    </div>
  );
}

/** A visible label on values that are not measurements - illustrative or fictitious. */
export function Disclaimer({ kind, text }: { kind: 'illustrative' | 'fictitious'; text?: Localized }) {
  const { t, l } = useLocale();
  return (
    <p className={`disclaimer disclaimer-${kind}`}>
      <b>{t(kind)}</b>
      {text && <span> · {l(text)}</span>}
    </p>
  );
}
