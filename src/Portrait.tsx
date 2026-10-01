import { useCallback, useRef } from 'react';
import { ChapterHead, Chapters, Footer, type CaseProps } from './Chapters';
import { chapterIds, chapters, keys, person } from './content';
import { Intro, type IntroPhase } from './Intro';
import { CaseFacts, CaseVisual } from './Sketch';
import { useActiveSection, useCaseTrack } from './scroll';
import { Tilt } from './tilt';

const RAIL = 40;

function Rail() {
  const segments = useRef<(HTMLAnchorElement | null)[]>([]);
  const fill = useCallback((progress: number[]) => {
    progress.forEach((p, i) => segments.current[i]?.style.setProperty('--p', p.toFixed(3)));
  }, []);
  const active = useActiveSection(chapterIds, RAIL + 24, fill);
  const current = chapters[active];

  return (
    <nav className="rail" aria-label="Sections">
      <div className="rail__in">
        <p className="rail__label" aria-live="polite">
          <span className="rail__now">
            <span className="rail__brand">{person.name}</span>
            <span className="rail__dash" aria-hidden="true">
              —
            </span>
            <span className="rail__role">{person.mark}</span>
            {current && <span className="rail__section">{current.short}</span>}
          </span>
          <span className="num">
            {current ? `${String(active + 1).padStart(2, '0')} / ${String(chapters.length).padStart(2, '0')}` : ''}
          </span>
        </p>
        <ol className="rail__bars">
          {chapters.map((c, i) => (
            <li key={c.id}>
              <a
                ref={(el) => {
                  segments.current[i] = el;
                }}
                className="rail__seg"
                href={`#${c.id}`}
                aria-label={c.short}
                aria-current={active === i ? 'location' : undefined}
              />
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}

function Hero({ phase }: { phase: IntroPhase }) {
  return (
    <section className="hp" data-intro={phase} aria-labelledby="hero-name">
      <div className="hp__photo">
        <img
          src={person.portrait.src}
          alt={person.portrait.alt}
          width={person.portrait.width}
          height={person.portrait.height}
          fetchPriority="high"
        />
      </div>
      <Intro />
      <ul className="keys hp__keys">
        {keys.map((key) => (
          <Tilt as="li" key={key.label} className="key" max={3} depth={8}>
            <span className="key__v">{key.value}</span>
            <span className="key__l">{key.label}</span>
          </Tilt>
        ))}
      </ul>
    </section>
  );
}

/** Title, figure, then the table. The figure plays on arrival and when the pointer enters. */
function CaseSequence({ chapter, id }: CaseProps) {
  const ref = useRef<HTMLDivElement>(null);
  useCaseTrack(ref);
  return (
    <section
      id={chapter.id}
      className="ch case"
      aria-labelledby={`${chapter.id}-title`}
      data-chapter={chapter.id}
    >
      <div className="wrap ch__in">
        <ChapterHead chapter={chapter} kickerAfter />
        <div ref={ref} className="case__track">
          <div className="case__stage">
            <Tilt className="card plate" max={4} depth={12}>
              <CaseVisual id={id} />
            </Tilt>
          </div>
        </div>
        <CaseFacts id={id} />
      </div>
    </section>
  );
}

export function Portrait({ introPhase }: { introPhase: IntroPhase }) {
  return (
    <div className="portrait">
      <Rail />
      <main id="top" className="pt">
        <Hero phase={introPhase} />
        <Chapters Case={CaseSequence} />
      </main>
      <Footer />
    </div>
  );
}
