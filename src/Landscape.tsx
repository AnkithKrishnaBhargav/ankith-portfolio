import { useRef } from 'react';
import { ChapterHead, Chapters, Footer, type CaseProps } from './Chapters';
import { chapterIds, chapters, keys, person } from './content';
import { Intro, type IntroPhase } from './Intro';
import { CaseFacts, CaseVisual } from './Sketch';
import { useActiveSection, useCaseTrack, useScrolledPast } from './scroll';
import { Tilt } from './tilt';

const HEADER = 64;

function Header() {
  const scrolled = useScrolledPast();
  const active = useActiveSection(chapterIds, HEADER + 32);
  return (
    <header className={scrolled ? 'hdr is-scrolled' : 'hdr'}>
      <div className="wrap hdr__in">
        <a className="hdr__name" href="#top">
          <span>{person.name}</span>
          <span className="hdr__dash" aria-hidden="true">
            —
          </span>
          <span className="hdr__role">{person.mark}</span>
        </a>
        <nav aria-label="Sections">
          <ul>
            {chapters.map((c, i) => (
              <li key={c.id}>
                <a href={`#${c.id}`} aria-current={active === i ? 'location' : undefined}>
                  {c.short}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

function Hero({ phase }: { phase: IntroPhase }) {
  return (
    <section className="hl" data-intro={phase} aria-labelledby="hero-name">
      <div className="hl__stage">
        <div className="wrap hl__grid">
          <div className="hl__text">
            <Intro />
          </div>

          <figure className="hl__photo">
            <div className="hl__frame">
              <img
                src={person.portrait.src}
                alt={person.portrait.alt}
                width={person.portrait.width}
                height={person.portrait.height}
                fetchPriority="high"
              />
            </div>
            <div className="card hl__card">
              <ul className="keys">
                {keys.map((key) => (
                  <Tilt as="li" key={key.label} className="key" max={3} depth={8}>
                    <span className="key__v">{key.value}</span>
                    <span className="key__l">{key.label}</span>
                  </Tilt>
                ))}
              </ul>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}

/** Spread: the title sits beside the figure and the table. The figure plays on arrival and when the pointer enters. */
function CaseSpread({ chapter, id }: CaseProps) {
  const ref = useRef<HTMLElement>(null);
  useCaseTrack(ref);
  return (
    <section
      ref={ref}
      id={chapter.id}
      className="ch case case__track"
      aria-labelledby={`${chapter.id}-title`}
      data-chapter={chapter.id}
    >
      <div className="case__stage">
        <div className="case__layout">
          <div className="case__copy">
            <ChapterHead chapter={chapter} kickerAfter />
          </div>
          <Tilt className="card plate" max={4} depth={12}>
            <CaseVisual id={id} />
            <CaseFacts id={id} />
          </Tilt>
        </div>
      </div>
    </section>
  );
}

export function Landscape({ introPhase }: { introPhase: IntroPhase }) {
  return (
    <div className="landscape">
      <Header />
      <main id="top">
        <Hero phase={introPhase} />
        <Chapters Case={CaseSpread} />
      </main>
      <Footer />
    </div>
  );
}
