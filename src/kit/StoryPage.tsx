import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useLocale } from '../i18n';
import { prefersReducedMotion } from './motion';
import NetworkCanvas from './NetworkCanvas';
import { Quiz } from './Quiz';
import { Sources } from './Sources';
import type { Chapter, Hero as HeroContent, QuizContent, Source } from './types';

/**
 * The frame of every story: hero, sticky chapter navigation, the chapters
 * (children), an optional quiz and the sources.
 */
export function StoryPage({
  id,
  hero,
  chapters,
  quiz,
  sources,
  children
}: {
  id: string;
  hero: HeroContent;
  chapters: Chapter[];
  quiz?: QuizContent;
  sources: Source[];
  children: ReactNode;
}) {
  return (
    <div className="story">
      <Hero storyId={id} hero={hero} chapters={chapters} />
      <ChapterNav storyId={id} chapters={chapters} />
      {children}
      {quiz && <Quiz quiz={quiz} />}
      <Sources sources={sources} />
    </div>
  );
}

function Hero({ storyId, hero, chapters }: { storyId: string; hero: HeroContent; chapters: Chapter[] }) {
  const { l, t } = useLocale();
  return (
    <header className="story-hero">
      <NetworkCanvas />
      <div className="story-hero-glow" aria-hidden="true" />
      <div className="story-hero-orb" aria-hidden="true" />
      <div className="story-hero-content">
        <p className="story-eyebrow">{l(hero.eyebrow)}</p>
        <h1 className="story-hero-title">
          <span className="line">{l(hero.titleA)}</span>
          <span className="line gradient">{l(hero.titleB)}</span>
        </h1>
        <p className="story-hero-lead">{l(hero.lead)}</p>
        <div className="story-hero-meta">
          {hero.meta.map((item, i) => (
            <span key={i} className="chip">
              {l(item)}
            </span>
          ))}
        </div>
        <ol className="story-hero-chapters">
          {chapters.map((chapter, index) => (
            <li key={chapter.id} style={{ animationDelay: `${900 + index * 110}ms` }}>
              <a href={`#${storyId}/${chapter.id}`}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                {l(chapter.short)}
              </a>
            </li>
          ))}
        </ol>
        <a className="story-cta" href={`#${storyId}/${chapters[0].id}`}>
          {t('start')} <span aria-hidden="true">↓</span>
        </a>
      </div>
    </header>
  );
}

/** Sticky chapter pills with a reading progress bar. */
function ChapterNav({ storyId, chapters }: { storyId: string; chapters: Chapter[] }) {
  const { l } = useLocale();
  const [active, setActive] = useState('');
  const [progress, setProgress] = useState(0);
  const inner = useRef<HTMLDivElement>(null);

  // on narrow screens the pills scroll sideways: keep the active one in view (without scrolling the page)
  useEffect(() => {
    const bar = inner.current;
    const pill = bar?.querySelector<HTMLElement>('.is-active');
    if (!bar || !pill) return;
    const left = pill.offsetLeft - (bar.clientWidth - pill.offsetWidth) / 2;
    bar.scrollTo({ left: Math.max(0, left), behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }, [active]);

  useEffect(() => {
    // the active chapter is the last one whose top has passed the middle of the screen
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setProgress(max > 0 ? scrollY / max : 0);
      let current = '';
      for (const chapter of chapters) {
        const section = document.getElementById(chapter.id);
        if (section && section.getBoundingClientRect().top < innerHeight / 2) current = chapter.id;
      }
      setActive(current);
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, [chapters]);

  return (
    <nav className="story-nav" aria-label="Chapters">
      <div className="story-nav-inner" ref={inner}>
        {chapters.map((chapter, index) => (
          <a key={chapter.id} href={`#${storyId}/${chapter.id}`} className={active === chapter.id ? 'is-active' : ''}>
            <span className="story-nav-num">{index + 1}</span>
            {l(chapter.short)}
          </a>
        ))}
      </div>
      <div className="story-nav-progress" style={{ transform: `scaleX(${progress})` }} />
    </nav>
  );
}
