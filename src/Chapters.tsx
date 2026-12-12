import { useEffect, useId, useState, type ComponentType, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import {
  archive,
  chapters,
  contact,
  isCase,
  person,
  experience,
  publications,
  record,
  skills,
  type CaseId,
  type Chapter,
  type Link,
} from './content';
import { CuriosityHero } from './CuriosityHero';
import { Rise } from './scroll';

function drivePreview(href: string) {
  const id = href.match(/\/d\/([^/]+)/)?.[1];
  return id ? `https://drive.google.com/file/d/${id}/preview` : href;
}

function Mark({ name }: { name: 'github' | 'paper' | 'external' }) {
  const common = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };
  if (name === 'github') {
    return (
      <svg {...common}>
        <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6.1a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.7 2.7 5.8 5.5 6.1-.6.6-.6 1.2-.5 2V21" />
      </svg>
    );
  }
  if (name === 'external') {
    return (
      <svg {...common}>
        <path d="M14 4h6v6" />
        <path d="M10 14 20 4" />
        <path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M7 3.5h7l4 4V20.5H7z" />
      <path d="M14 3.5V8h4.2" />
      <path d="M9.5 12.5h5M9.5 16h3.2" />
    </svg>
  );
}

function PaperLink({ paper }: { paper: Link }) {
  const [open, setOpen] = useState(false);
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <>
      <button type="button" className="ch__chip paper-open" onClick={() => setOpen(true)}>
        <span className="also__icon">
          <Mark name="paper" />
        </span>
        {paper.label}
      </button>
      {open &&
        createPortal(
        <div className="paper-pop" onClick={() => setOpen(false)}>
          <div
            className="paper-pop__sheet"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="paper-pop__bar">
              <span id={titleId} className="paper-pop__title">
                {paper.label}
              </span>
              <button type="button" className="paper-pop__close" onClick={() => setOpen(false)}>
                Close
              </button>
            </div>
            <iframe className="paper-pop__frame" title="Paper preview" src={drivePreview(paper.href)} />
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}

export type CaseProps = { chapter: Chapter; id: CaseId };

export function ChapterHead({ chapter, kickerAfter = false }: { chapter: Chapter; kickerAfter?: boolean }) {
  return (
    <>
      <h2 id={`${chapter.id}-title`} className="display ch__title">
        {chapter.title}
      </h2>
      {kickerAfter && <p className="ch__kicker">{chapter.kicker}</p>}
      {chapter.subtitle && <p className="ch__sub">{chapter.subtitle}</p>}
      {(chapter.meta.length > 0 || chapter.link || chapter.paper || chapter.publishedLink) && (
        <p className="ch__meta">
          {chapter.meta.map((m) =>
            chapter.paper && m === chapter.paper.label ? (
              <PaperLink key={m} paper={chapter.paper} />
            ) : (
              <span key={m}>{m}</span>
            ),
          )}
          {chapter.publishedLink && (
            <a
              className="ch__chip"
              href={chapter.publishedLink.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="also__icon">
                <Mark name="external" />
              </span>
              {chapter.publishedLink.label}
            </a>
          )}
          {chapter.link && (
            <a className="ch__chip" href={chapter.link.href}>
              <span className="also__icon">
                <Mark name="github" />
              </span>
              {chapter.link.label}
            </a>
          )}
        </p>
      )}
    </>
  );
}

function Frame({
  chapter,
  className,
  children,
}: {
  chapter: Chapter;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={chapter.id}
      className={className ? `ch ${className}` : 'ch'}
      aria-labelledby={`${chapter.id}-title`}
      data-chapter={chapter.id}
    >
      <div className="wrap ch__in">
        <p className="ch__kicker">{chapter.kicker}</p>
        <div className="ch__body">
          <ChapterHead chapter={chapter} />
          {children}
        </div>
      </div>
    </section>
  );
}

function Experience({ chapter }: { chapter: Chapter }) {
  return (
    <Frame chapter={chapter} className="ch--experience">
      <ul className="points">
        {experience.map((point, i) => (
          <Rise as="li" key={point.label} className="point" tilt={1}>
            <p className="point__n num">{String(i + 1).padStart(2, '0')}</p>
            <p className="point__k">{point.label}</p>
            <p className="point__t">{point.text}</p>
          </Rise>
        ))}
      </ul>
    </Frame>
  );
}

function Publications({ chapter }: { chapter: Chapter }) {
  return (
    <Frame chapter={chapter} className="ch--publications">
      <ul className="pubs">
        {publications.map((pub) => (
          <Rise as="li" key={pub.title} className="pub__row">
            <span className="pub__venue num">{pub.venue}</span>
            <div className="pub__content">
              <span
                className={
                  pub.status === 'Published'
                    ? 'pub__badge pub__badge--published'
                    : 'pub__badge pub__badge--draft'
                }
              >
                {pub.status}
              </span>
              <h3 className="pub__title">{pub.title}</h3>
              <p className="pub__authors">
                {pub.authors.map((author, index) => (
                  <span key={author}>
                    {index > 0 && ', '}
                    {author === person.name ? (
                      <span className="pub__me">{author}</span>
                    ) : (
                      author
                    )}
                  </span>
                ))}
              </p>
              <p className="pub__context num">{pub.context}</p>
              <div className="pub__chips">
                {pub.externalLinks?.map((link) => (
                  <a
                    key={link.href}
                    className="ch__chip"
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="also__icon">
                      <Mark name="external" />
                    </span>
                    {link.label}
                  </a>
                ))}
                <PaperLink paper={pub.paper} />
                <a
                  className="ch__chip"
                  href={pub.code.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="also__icon">
                    <Mark name="github" />
                  </span>
                  {pub.code.label}
                </a>
                <a className="ch__chip ch__chip--plain" href={pub.projectHref}>
                  Related project <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
          </Rise>
        ))}
      </ul>
    </Frame>
  );
}

function RepoGlyph({ name }: { name: string }) {
  const common = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };
  if (name === 'Multi-Agent-Data-Transformer') {
    return (
      <svg {...common}>
        <circle cx="9" cy="12" r="5.2" />
        <circle cx="15" cy="12" r="5.2" />
      </svg>
    );
  }
  if (name === 'Real-Time-Multilingual-Query-Handler') {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="8" />
        <path d="M4 12h16" />
        <path d="M12 4c2.2 2.4 3.4 5.1 3.4 8s-1.2 5.6-3.4 8c-2.2-2.4-3.4-5.1-3.4-8s1.2-5.6 3.4-8z" />
      </svg>
    );
  }
  if (name === 'Resume_parsing') {
    return (
      <svg {...common}>
        <path d="M7 3.5h7l4 4V20.5H7z" />
        <path d="M14 3.5V8h4.2" />
        <path d="M9.5 12.5h5M9.5 16h3.2" />
      </svg>
    );
  }
  if (name === 'Intelligent-Resume-Analyzer') {
    return (
      <svg {...common}>
        <path d="M6 4h7l3.5 3.5V20H6z" />
        <path d="M13 4v4h3.5" />
        <circle cx="15.5" cy="15.5" r="3" />
        <path d="M17.7 17.7 20 20" />
      </svg>
    );
  }
  if (name === 'Internals_Basics') {
    return (
      <svg {...common}>
        <rect x="7" y="7" width="10" height="10" rx="1.5" />
        <path d="M10 4v3M14 4v3M10 17v3M14 17v3M4 10h3M4 14h3M17 10h3M17 14h3" />
      </svg>
    );
  }
  if (name === 'AI-tool-') {
    return (
      <svg {...common}>
        <path d="M14.5 6.5a4 4 0 0 0-5.3 5.3L4 17l3 3 5.2-5.2a4 4 0 0 0 5.3-5.3L15 12l-2.5-2.5 2-3z" />
      </svg>
    );
  }
  if (name === 'AI_Projects') {
    return (
      <svg {...common}>
        <path d="M4 8.5V19h16V10H11.2L9.2 8H4.2" />
        <path d="M4 8.5V6h4.2l2 2.5" />
      </svg>
    );
  }
  if (name === 'ALA-Algorithms') {
    return (
      <svg {...common}>
        <circle cx="6" cy="6" r="2" />
        <circle cx="6" cy="18" r="2" />
        <circle cx="18" cy="12" r="2" />
        <path d="M8 6h3.2A3.8 3.8 0 0 1 15 9.8V12M8 18h3.2A3.8 3.8 0 0 0 15 14.2V12" />
      </svg>
    );
  }
  if (name === 'Datastructures') {
    return (
      <svg {...common}>
        <path d="M12 3.5 20 8 12 12.5 4 8z" />
        <path d="M4 12l8 4.5L20 12" />
        <path d="M4 16l8 4.5L20 16" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M9 7 4.5 12 9 17" />
      <path d="M15 7l4.5 5L15 17" />
    </svg>
  );
}

function Archive({ chapter }: { chapter: Chapter }) {
  return (
    <Frame chapter={chapter} className="ch--archive">
      <ul className="repos">
        {archive.described.map((repo) => (
          <Rise as="li" key={repo.name} className="card repo" tilt={4}>
            <span className="repo__icon">
              <RepoGlyph name={repo.name} />
            </span>
            <a className="repo__name" href={repo.href}>
              {repo.name} <span className="repo__arrow" aria-hidden="true">→</span>
            </a>
            <p className="repo__sum">{repo.summary}</p>
            <p className="repo__detail">{repo.detail}</p>
            <ul className="repo__stack">
              {repo.stack.split(', ').map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Rise>
        ))}
      </ul>
      <div className="also">
        <p className="also__k">Also public</p>
        <ul className="also__list">
          {archive.named.map((repo) => (
            <li key={repo.href}>
              <a href={repo.href}>
                <span className="also__icon">
                  <RepoGlyph name={repo.label} />
                </span>
                {repo.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="also">
        <p className="also__k">Coursework</p>
        <ul className="also__list">
          {archive.coursework.map((repo) => (
            <li key={repo.href}>
              <a href={repo.href}>
                <span className="also__icon">
                  <RepoGlyph name={repo.label} />
                </span>
                {repo.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Frame>
  );
}

function Record({ chapter }: { chapter: Chapter }) {
  return (
    <Frame chapter={chapter} className="ch--record">
      {record.map((group) => (
        <div key={group.title} className={group.title === 'Education' ? 'ledger ledger--edu' : 'ledger'}>
          <h3 className="ledger__title">{group.title}</h3>
          <ul>
            {group.entries.map((entry) => (
              <Rise as="li" key={entry.what} className="ledger__row">
                <span className="ledger__when num">{entry.when}</span>
                <span className="ledger__what">
                  <span className="ledger__name">{entry.what}</span>
                  {entry.where && <span className="ledger__where">{entry.where}</span>}
                </span>
                <span className="ledger__detail num">
                  {(Array.isArray(entry.detail) ? entry.detail : [entry.detail]).map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </span>
              </Rise>
            ))}
          </ul>
        </div>
      ))}
      <div className="skills card">
        <p className="skills__k">{skills.lead}</p>
        <ul className="skills__groups">
          {skills.groups.map((group) => (
            <li key={group.label} className="skills__group">
              <span className="skills__label">{group.label}</span>
              <ul className="skills__items">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </Frame>
  );
}

function Contact({ chapter }: { chapter: Chapter }) {
  return (
    <Frame chapter={chapter} className="ch--contact">
      <div className="card contact">
        <a className="action" href={contact.email.href}>
          <span className="action__verb">Email</span>
          <span>{contact.email.label}</span>
        </a>
        <ul className="contact__links">
          <li>
            <span className="contact__k">Phone</span>
            <a href={contact.phone.href}>{contact.phone.label}</a>
          </li>
          <li>
            <span className="contact__k">Resume</span>
            <a href={contact.resume.href} download={contact.resume.filename}>
              {contact.resume.label}
            </a>
          </li>
          <li>
            <span className="contact__k">LinkedIn</span>
            <a href={contact.linkedin.href}>linkedin.com/in/ankithkrishnabhargav</a>
          </li>
          <li>
            <span className="contact__k">GitHub</span>
            <a href={contact.github.href}>github.com/AnkithKrishnaBhargav</a>
          </li>
        </ul>
        <p className="contact__place">{person.location}</p>
      </div>
    </Frame>
  );
}

/** Renders every chapter in order. Each composition supplies its own case layout. */
export function Chapters({ Case }: { Case: ComponentType<CaseProps> }) {
  return (
    <>
      <CuriosityHero />
      {chapters.map((c) => {
        if (isCase(c.id)) return <Case key={c.id} chapter={c} id={c.id} />;
        switch (c.id) {
          case 'experience':
            return <Experience key={c.id} chapter={c} />;
          case 'publications':
            return <Publications key={c.id} chapter={c} />;
          case 'archive':
            return <Archive key={c.id} chapter={c} />;
          case 'record':
            return <Record key={c.id} chapter={c} />;
          case 'contact':
            return <Contact key={c.id} chapter={c} />;
        }
      })}
    </>
  );
}

export function Footer() {
  return (
    <footer className="ft">
      <div className="wrap ft__in">
        <span>{person.name}</span>
        <span>{person.location}</span>
      </div>
    </footer>
  );
}
