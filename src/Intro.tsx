import { useEffect, useState } from 'react';
import { intro, person } from './content';

export type IntroPhase = 'who-q' | 'who' | 'what-q' | 'what' | 'done';

/** Plays once per page load. A refresh starts it again. Reduced motion shows the finished intro. */
export function useIntroPhase(): IntroPhase {
  const [phase, setPhase] = useState<IntroPhase>(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'done' : 'who-q',
  );

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timers = [
      window.setTimeout(() => setPhase('who'), 2000),
      window.setTimeout(() => setPhase('what-q'), 5200),
      window.setTimeout(() => setPhase('what'), 7600),
      window.setTimeout(() => setPhase('done'), 12800),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  return phase;
}

export function Intro() {
  return (
    <div className="intro">
      <p className="intro__open">
        <span className="intro__dot" aria-hidden="true" />
        {intro.open}
      </p>
      <h1 id="hero-name" className="display intro__name">
        {person.name}
      </h1>
      <p className="intro__title">{intro.title}</p>
      <div className="intro__below">
        <p className="intro__q intro__q--who" aria-hidden="true">
          Who am I?
        </p>
        <div className="intro__body">
          <div className="intro__who-slot">
            <p className="intro__who">{intro.who}</p>
          </div>
          <div className="intro__what">
            {intro.what.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <p className="intro__q intro__q--what" aria-hidden="true">
          What I do?
        </p>
      </div>
    </div>
  );
}
