import { useEffect, useState } from 'react';
import { brand } from './brand/brand';
import { Logo } from './brand/Logo';
import { locales, useLocale } from './i18n';
import { prefersReducedMotion, trackPointer } from './kit/motion';
import { TagChip } from './kit/Section';
import { stories, type Story, type StoryKind } from './stories';
import type { Tone } from './kit/types';

/** #larkspur-pov opens a story, #larkspur-pov/case one of its chapters. */
const currentRoute = () => {
  const [storyId = '', chapterId = ''] = decodeURIComponent(location.hash.slice(1)).split('/');
  return { storyId, chapterId };
};

const kindTone: Record<StoryKind, Tone> = {
  training: 'accent-3',
  pov: 'accent-1',
  bid: 'accent-2',
  preRead: 'warning'
};

export default function App() {
  const { locale, setLocale, t, l } = useLocale();
  const [route, setRoute] = useState(currentRoute);

  useEffect(() => {
    const onHash = () => setRoute(currentRoute());
    addEventListener('hashchange', onHash);
    return () => removeEventListener('hashchange', onHash);
  }, []);

  const story = stories.find((item) => item.id === route.storyId) ?? (stories.length === 1 ? stories[0] : undefined);

  useEffect(() => {
    document.title = story ? `${l(story.title)} · ${brand.name}` : brand.name;
  }, [story, l]);

  return (
    <div className="shell">
      <header className="header">
        <a className="brand" href="#" aria-label={`${brand.name} - ${t('allStories')}`}>
          <Logo />
        </a>
        <span className="brand-divider" aria-hidden="true" />
        <span className="header-context">{l(brand.context)}</span>
        <div className="header-actions">
          {story && (
            <button type="button" className="print-button" title={t('printHint')} onClick={() => print()}>
              ⎙ {t('print')}
            </button>
          )}
          <div className="locales" role="group" aria-label={t('language')}>
            {locales.map((code) => (
              <button key={code} type="button" aria-pressed={code === locale} onClick={() => setLocale(code)}>
                {code.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </header>
      {story ? <StoryRoute story={story} chapterId={route.chapterId} /> : <Home />}
      <footer className="footer">
        <Logo withName={false} />
        <span>{l(brand.footer)}</span>
      </footer>
    </div>
  );
}

function Home() {
  const { t, l } = useLocale();

  // braces matter: newer browsers return a promise from scrollTo, which React would take for a clean-up function
  useEffect(() => {
    scrollTo(0, 0);
  }, []);

  return (
    <main className="home">
      <div className="home-orb" aria-hidden="true" />
      <p className="home-eyebrow">{brand.name}</p>
      <h1 className="home-title">
        <span className="gradient-text">{l(brand.homeTitle)}</span>
      </h1>
      <p className="home-lead">{l(brand.homeLead)}</p>
      <div className="home-stories">
        {stories.map((item) => (
          <a key={item.id} className="story-card" href={`#${item.id}`} onPointerMove={trackPointer}>
            <span className="story-card-kind">
              <TagChip tag={{ label: { en: t(item.kind) }, tone: kindTone[item.kind] }} />
            </span>
            <h2>{l(item.title)}</h2>
            <p>{l(item.summary)}</p>
            <div className="story-card-meta">
              {item.meta.map((meta, i) => (
                <span key={i}>
                  {i > 0 && '· '}
                  {l(meta)}
                </span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </main>
  );
}

function StoryRoute({ story, chapterId }: { story: Story; chapterId: string }) {
  useEffect(() => {
    const target = chapterId && document.getElementById(chapterId);
    if (!target) {
      scrollTo(0, 0);
      return;
    }
    const behavior = prefersReducedMotion() ? 'auto' : 'smooth';
    target.scrollIntoView({ behavior });
    // The chapters above can still change height right after the jump - the web font swapping in, for one -
    // and a smooth scroll would end where the chapter used to be. For a moment, follow those changes and aim
    // at the chapter again, until the reader scrolls themselves.
    const offset = () => Math.round(target.getBoundingClientRect().top + scrollY);
    let aimedAt = offset();
    const settle = new ResizeObserver(() => {
      if (offset() === aimedAt) return;
      aimedAt = offset();
      target.scrollIntoView({ behavior });
    });
    settle.observe(document.body);
    const stop = () => {
      settle.disconnect();
      clearTimeout(timer);
      for (const type of ['wheel', 'touchstart', 'keydown', 'pointerdown']) removeEventListener(type, stop);
    };
    const timer = setTimeout(stop, 2000);
    for (const type of ['wheel', 'touchstart', 'keydown', 'pointerdown'])
      addEventListener(type, stop, { passive: true });
    return stop;
  }, [story, chapterId]);

  return <story.component />;
}
