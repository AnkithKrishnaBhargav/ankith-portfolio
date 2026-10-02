import { useRef } from 'react';
import { ChapterHead, Chapters, Footer, type CaseProps } from './Chapters';
import { keys, person } from './content';
import { Intro, type IntroPhase } from './Intro';
import { CaseFacts, CaseVisual } from './Sketch';
import { useCaseTrack } from './scroll';
import { Tilt } from './tilt';

function Rail() {
  return (
    <header className="rail">
      <div className="rail__in">
        <a className="rail__identity" href="#top">
          <span className="rail__brand">{person.name}</span>
          <span className="rail__dash" aria-hidden="true">
            —
          </span>
          <span className="rail__role">{person.mark}</span>
        </a>
        <a className="rail__touch" href="#contact">
          Get in touch
          <span className="rail__arrow" aria-hidden="true">
            ↗
          </span>
        </a>
      </div>
    </header>
  );
}

function Hero({ phase }: { phase: IntroPhase }) {
  return (
    <section className="hp" data-intro={phase} aria-labelledby="hero-name">
      <div className="hp__photo">
        <div className="hp__frame">
          <img
            src={person.portrait.src}
            alt={person.portrait.alt}
            width={person.portrait.width}
            height={person.portrait.height}
            fetchPriority="high"
          />
        </div>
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
