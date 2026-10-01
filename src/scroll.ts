import { useCardTilt } from './tilt';
import {
  createElement,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from 'react';

type Listener = () => void;

const listeners = new Set<Listener>();
let frame = 0;

const flush = () => {
  frame = 0;
  listeners.forEach((l) => l());
};

const schedule = () => {
  if (!frame) frame = requestAnimationFrame(flush);
};

/** Runs `listener` once now and then at most once per animation frame while scrolling or resizing. */
export function onScrollFrame(listener: Listener) {
  if (listeners.size === 0) {
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
  }
  listeners.add(listener);
  listener();
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    }
  };
}

export const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

export type Measure = (rect: DOMRect, viewportHeight: number) => number;

const PLAY_MS = 3200;

/** Plays the case figure from the start. Dispatches `case-p` with progress 0–1. */
function playCase(el: HTMLElement) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const previous = Number(el.dataset.play);
  if (previous) cancelAnimationFrame(previous);
  if (reduce) {
    el.style.setProperty('--p', '1');
    el.dispatchEvent(new CustomEvent('case-p', { detail: 1 }));
    return;
  }
  const t0 = performance.now();
  const step = (now: number) => {
    const p = Math.min(1, (now - t0) / PLAY_MS);
    el.style.setProperty('--p', p.toFixed(4));
    el.dispatchEvent(new CustomEvent('case-p', { detail: p }));
    if (p < 1) el.dataset.play = String(requestAnimationFrame(step));
    else delete el.dataset.play;
  };
  el.dataset.play = String(requestAnimationFrame(step));
}

/**
 * The figure plays once as the case scrolls into view, and again whenever the pointer enters it.
 * Reduced motion shows the settled frame.
 */
export function useCaseTrack(ref: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      playCase(el);
      return;
    }
    let seen = false;
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.some(
          (entry) => entry.isIntersecting && entry.boundingClientRect.top < window.innerHeight * 0.8,
        );
        if (hit && !seen) playCase(el);
        seen = hit;
      },
      { threshold: [0, 0.2, 0.4] },
    );
    io.observe(el);
    const onPoint = () => playCase(el);
    el.addEventListener('pointerenter', onPoint);
    return () => {
      io.disconnect();
      el.removeEventListener('pointerenter', onPoint);
      const frameId = Number(el.dataset.play);
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [ref]);
}

/** Writes the element's scroll progress (0–1) to its `--p` custom property. `measure` must be stable. */
export function useScrollVar(ref: RefObject<HTMLElement | null>, measure: Measure) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    return onScrollFrame(() => {
      const p = clamp01(measure(el.getBoundingClientRect(), window.innerHeight));
      el.style.setProperty('--p', p.toFixed(4));
    });
  }, [ref, measure]);
}

/** 0 when the element's top reaches 92% of the viewport, 1 about a quarter-screen later. */
export const enterProgress: Measure = (r, vh) => (vh * 0.92 - r.top) / (vh * 0.26);

export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(query);
      m.addEventListener('change', cb);
      return () => m.removeEventListener('change', cb);
    },
    () => window.matchMedia(query).matches,
  );
}

export function useScrolledPast(offset = 2) {
  const [past, setPast] = useState(false);
  useEffect(() => onScrollFrame(() => setPast(window.scrollY > offset)), [offset]);
  return past;
}

/**
 * Tracks which anchored section has crossed a line `offset` px below the viewport top.
 * Keep `offset` just past the scroll-padding so an anchor jump activates its own section.
 * `onFrame` receives each section's progress past that line, for rails that fill.
 */
export function useActiveSection(
  ids: readonly string[],
  offset: number,
  onFrame?: (progress: number[]) => void,
) {
  const [active, setActive] = useState(-1);
  const frameCb = useRef(onFrame);
  useLayoutEffect(() => {
    frameCb.current = onFrame;
  });

  useEffect(
    () =>
      onScrollFrame(() => {
        const y = offset;
        const atEnd =
          window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
        let current = -1;
        const progress = ids.map((id, i) => {
          const el = document.getElementById(id);
          if (!el) return 0;
          const r = el.getBoundingClientRect();
          if (r.top <= y) current = i;
          return atEnd ? 1 : clamp01((y - r.top) / r.height);
        });
        if (atEnd) current = ids.length - 1;
        setActive(current);
        frameCb.current?.(progress);
      }),
    [ids, offset],
  );

  return active;
}

type Tag = 'div' | 'p' | 'span' | 'h1' | 'li';

/** Fades and lifts between `a` and `b` of the nearest inherited `--p`. */
export function Reveal({
  a,
  b,
  as = 'span',
  className,
  children,
}: {
  a: number;
  b: number;
  as?: Tag;
  className?: string;
  children: ReactNode;
}) {
  return createElement(
    as,
    {
      className: className ? `reveal ${className}` : 'reveal',
      style: { '--a': a, '--b': b } as CSSProperties,
    },
    children,
  );
}

/** Reveal driven by the element's own position as it enters the viewport. */
export function Rise({
  as = 'div',
  className,
  children,
  tilt = 0,
}: {
  as?: Tag;
  className?: string;
  children: ReactNode;
  tilt?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  useScrollVar(ref, enterProgress);
  const { handleMouseMove, handleMouseLeave } = useCardTilt(ref);
  const tilted = tilt > 0;
  const names = ['reveal', tilted ? 'tilt-card' : '', className].filter(Boolean).join(' ');
  return createElement(
    as,
    {
      ref,
      className: names,
      onMouseMove: tilted ? handleMouseMove : undefined,
      onMouseLeave: tilted ? handleMouseLeave : undefined,
    },
    children,
  );
}
