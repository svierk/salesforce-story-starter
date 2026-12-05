import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** ?print in the URL renders the print layout on screen - scripts/pdf.mjs uses it. */
export const printRequested = () => new URLSearchParams(location.search).has('print');

/**
 * True while the page is printed: with ?print, and between the browser's
 * beforeprint and afterprint events (Ctrl+P). Components show their final state
 * then - every value counted up, every quiz answer, nothing waiting to reveal.
 */
export function usePrinting() {
  const [printing, setPrinting] = useState(printRequested);
  useEffect(() => {
    if (printRequested()) return;
    const on = () => setPrinting(true);
    const off = () => setPrinting(false);
    addEventListener('beforeprint', on);
    addEventListener('afterprint', off);
    return () => {
      removeEventListener('beforeprint', on);
      removeEventListener('afterprint', off);
    };
  }, []);
  return printing;
}

/**
 * True once the element has scrolled into view (and stays true).
 * Keep thresholds low: a tall block never reaches 30 % in a short window.
 */
export function useInView<T extends Element>(threshold = 0.15) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(printRequested);

  useEffect(() => {
    const element = ref.current;
    if (!element || inView) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [inView, threshold]);

  return [ref, inView] as const;
}

/** Fades and lifts its children in when they scroll into view. */
export function Reveal({
  children,
  delay = 0,
  className = '',
  as: Tag = 'div'
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'section' | 'li' | 'article';
}) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <Tag
      ref={ref as never}
      className={`reveal ${inView ? 'is-in' : ''} ${className}`}
      style={{ '--delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}

/** Counts up to a value once visible; shows the final value at once with reduced motion and in print. */
export function CountUp({
  to,
  decimals = 0,
  duration = 1600,
  prefix = '',
  suffix = '',
  locale
}: {
  to: number;
  decimals?: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  locale: string;
}) {
  const [ref, inView] = useInView<HTMLSpanElement>(0.5);
  const printing = usePrinting();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView && !printing) return;
    if (printing || prefersReducedMotion()) {
      setValue(to);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      setValue(to * (1 - Math.pow(1 - progress, 4)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, printing, to, duration]);

  const text = value.toLocaleString(locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  return (
    <span ref={ref} className="count">
      {prefix}
      {text}
      {suffix}
    </span>
  );
}

/** Lets a card glow where the pointer is (reads --mx / --my in CSS). */
export function trackPointer(event: React.PointerEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
}
