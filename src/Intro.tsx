import { useEffect, useState } from 'react';
import { intro, person } from './content';
import { useMediaQuery } from './scroll';

const ROTATE_MS = 2650;

function BooksIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 19.5V5.5A1.5 1.5 0 0 1 5.5 4H9v16H5.5A1.5 1.5 0 0 1 4 18.5" />
      <path d="M9 4h4v16H9z" />
      <path d="M13 5.2l3.8-1 3.2 14.5-3.8 1z" />
    </svg>
  );
}

export function Intro() {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % intro.headlinePhrases.length);
    }, ROTATE_MS);
    return () => window.clearInterval(id);
  }, [reducedMotion]);

  const active = reducedMotion ? 0 : index;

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
      <p className="intro__headline" aria-live="off">
        <span className="intro__lead">{intro.headlineLead}</span>{' '}
        <span className="intro__rot">
          <span className="sr-only">{intro.headlinePhrases[0]}</span>
          <span className="intro__rot-sizer" aria-hidden="true">
            {intro.headlinePhrases[0]}
          </span>
          {intro.headlinePhrases.map((phrase, i) => (
            <span
              key={phrase}
              className={i === active ? 'intro__phrase is-on' : 'intro__phrase'}
              aria-hidden="true"
            >
              {phrase}
            </span>
          ))}
        </span>
      </p>
      <p className="intro__edu">{intro.edu}</p>
      <p className="intro__body">{intro.body}</p>
      <a className="pub-card" href={intro.pubCard.href}>
        <span className="pub-card__tile" aria-hidden="true">
          <BooksIcon />
        </span>
        <span className="pub-card__copy">
          <span className="pub-card__title">{intro.pubCard.title}</span>
          <span className="pub-card__sub">{intro.pubCard.sub}</span>
        </span>
        <span className="pub-card__cta">
          {intro.pubCard.cta} <span aria-hidden="true">→</span>
        </span>
      </a>
    </div>
  );
}
