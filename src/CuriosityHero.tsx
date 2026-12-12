import { Tilt } from './tilt';

const steps = [
  {
    n: '01',
    title: 'Research',
    icon: 'search' as const,
    note: 'there has to be a better way...',
    angle: -90,
    notePos: 'top-right',
  },
  {
    n: '02',
    title: 'Prototype',
    icon: 'wrench' as const,
    note: 'let me try it myself',
    angle: -18,
    notePos: 'right',
  },
  {
    n: '03',
    title: 'Break it',
    icon: 'bug' as const,
    note: 'okay... why did that happen?',
    angle: 54,
    notePos: 'bottom-right',
  },
  {
    n: '04',
    title: 'Understand',
    icon: 'bulb' as const,
    note: 'what did I miss?',
    angle: 126,
    notePos: 'bottom-left',
  },
  {
    n: '05',
    title: 'Ship it',
    icon: 'rocket' as const,
    note: 'now make it useful',
    angle: 198,
    notePos: 'left',
  },
] as const;

const RING = {
  w: 680,
  h: 450,
  cx: 340,
  cy: 218,
  r: 148,
} as const;

function ringPoint(deg: number) {
  const rad = (deg * Math.PI) / 180;
  return {
    x: RING.cx + RING.r * Math.cos(rad),
    y: RING.cy + RING.r * Math.sin(rad),
  };
}

const chevronAngles = steps.map((step) => step.angle + 36);

const cards = [
  {
    icon: 'bulb' as const,
    title: 'Can this be made simpler?',
    text: 'I enjoy breaking down complex ideas.',
  },
  {
    icon: 'gear' as const,
    title: 'Why does this behave this way?',
    text: 'I like understanding the reasoning behind it.',
  },
  {
    icon: 'target' as const,
    title: 'What happens if I push it further?',
    text: "I'm always curious about the edge cases.",
  },
] as const;

function Glyph({ name }: { name: (typeof steps)[number]['icon'] | (typeof cards)[number]['icon'] }) {
  const common = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };
  if (name === 'search') {
    return (
      <svg {...common}>
        <circle cx="11" cy="11" r="6" />
        <path d="M16 16l4 4" />
      </svg>
    );
  }
  if (name === 'wrench') {
    return (
      <svg {...common}>
        <path d="M14.5 6.5a4 4 0 0 0-5.3 5.3L4 17l3 3 5.2-5.2a4 4 0 0 0 5.3-5.3L15 12l-2.5-2.5 2-3z" />
      </svg>
    );
  }
  if (name === 'bug') {
    return (
      <svg {...common}>
        <path d="M8 9a4 4 0 0 1 8 0v5a4 4 0 0 1-8 0V9z" />
        <path d="M12 9v9M5 11l3 1M19 11l-3 1M5 17l3-1M19 17l-3-1M9 6L8 4M15 6l1-2" />
      </svg>
    );
  }
  if (name === 'rocket') {
    return (
      <svg {...common}>
        <path d="M12 19c0-7 3-11 8-13-1 6-4 10-8 13z" />
        <path d="M12 19c0-7-3-11-8-13 1 6 4 10 8 13z" />
        <path d="M10 16l-3 3M14 16l3 3" />
      </svg>
    );
  }
  if (name === 'bulb') {
    return (
      <svg {...common}>
        <path d="M9 18h6M10 21h4" />
        <path d="M8 14a5 5 0 1 1 8 0c-.7.8-1.2 1.5-1.4 2.4H9.4C9.2 15.5 8.7 14.8 8 14z" />
      </svg>
    );
  }
  if (name === 'gear') {
    return (
      <svg {...common}>
        <path d="M19.4 13.4a7.6 7.6 0 0 0 .1-1.4 7.6 7.6 0 0 0-.1-1.4l2-1.5-2-3.5-2.4 1a7.3 7.3 0 0 0-2.5-1.5L14.2 2h-4.4l-.3 2.6a7.3 7.3 0 0 0-2.5 1.5l-2.4-1-2 3.5 2 1.5a7.6 7.6 0 0 0 0 2.8l-2 1.5 2 3.5 2.4-1a7.3 7.3 0 0 0 2.5 1.5L9.8 22h4.4l.3-2.6a7.3 7.3 0 0 0 2.5-1.5l2.4 1 2-3.5-2-1.5z" />
        <circle cx="12" cy="12" r="2.3" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <circle cx="12" cy="12" r="7" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2" />
    </svg>
  );
}

function FlowRing() {
  return (
    <div className="flow-ring">
      <svg
        className="flow-ring__svg"
        viewBox={`0 0 ${RING.w} ${RING.h}`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="flow-ring-stroke"
            gradientUnits="userSpaceOnUse"
            x1={RING.cx - RING.r}
            y1={RING.cy - RING.r}
            x2={RING.cx + RING.r}
            y2={RING.cy + RING.r}
          >
            <stop offset="0%" stopColor="#39e6c0" />
            <stop offset="100%" stopColor="#a66cff" />
          </linearGradient>
        </defs>
        <circle
          cx={RING.cx}
          cy={RING.cy}
          r={RING.r}
          fill="none"
          stroke="url(#flow-ring-stroke)"
          strokeWidth="1.5"
          opacity="0.55"
        />
        {chevronAngles.map((deg) => {
          const { x, y } = ringPoint(deg);
          return (
            <path
              key={deg}
              d="M -3.4 -4 L 3.4 0 L -3.4 4"
              transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(deg + 90).toFixed(1)})`}
              fill="none"
              stroke="url(#flow-ring-stroke)"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.82"
            />
          );
        })}
      </svg>

      <div
        className="flow-ring__center"
        style={{
          left: `${(RING.cx / RING.w) * 100}%`,
          top: `${(RING.cy / RING.h) * 100}%`,
        }}
      >
        <p className="flow-ring__caveat">a random question</p>
        <p className="flow-ring__ask">What if...?</p>
        <p className="flow-ring__caveat flow-ring__caveat--sub">every project starts here</p>
      </div>

      <ol className="flow-ring__steps">
        {steps.map((step) => {
          const { x, y } = ringPoint(step.angle);
          return (
            <li
              key={step.n}
              className="flow-ring__slot"
              style={{
                left: `${(x / RING.w) * 100}%`,
                top: `${(y / RING.h) * 100}%`,
              }}
            >
              <Tilt className="flow-pill">
                <span className="flow-pill__n num">{step.n}</span>
                <span className="flow-pill__icon">
                  <Glyph name={step.icon} />
                </span>
                <span className="flow-pill__title">{step.title}</span>
              </Tilt>
              <p className={`flow-note flow-note--${step.notePos}`}>{step.note}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function FlowList() {
  return (
    <div className="flow-list">
      <p className="flow-list__lead">a random question</p>
      <p className="flow-list__ask">What if...?</p>
      <ol className="flow-list__steps">
        {steps.map((step, index) => (
          <li
            key={step.n}
            className={
              index === steps.length - 1
                ? 'flow-list__row flow-list__row--last'
                : `flow-list__row flow-list__row--${index + 1}`
            }
          >
            <span className="flow-list__rail" aria-hidden="true">
              <span className="flow-list__badge num">{step.n}</span>
              {index < steps.length - 1 && <span className="flow-list__line" />}
            </span>
            <span className="flow-list__body">
              <span className="flow-list__title">{step.title}</span>
              <span className="flow-list__note">{step.note}</span>
            </span>
          </li>
        ))}
      </ol>
      <p className="flow-list__back">↺ ...and back to the next question</p>
    </div>
  );
}

function CuriosityFlow() {
  return (
    <div className="curiosity__flow">
      <FlowRing />
      <FlowList />
    </div>
  );
}

function CuriosityCard({
  icon,
  title,
  text,
}: {
  icon: (typeof cards)[number]['icon'];
  title: string;
  text: string;
}) {
  return (
    <Tilt as="li" className="curiosity-card" max={4} depth={12}>
      <span className="curiosity-card__icon">
        <Glyph name={icon} />
      </span>
      <span className="curiosity-card__title">{title}</span>
      <span className="curiosity-card__text">{text}</span>
    </Tilt>
  );
}

function CuriosityCards() {
  return (
    <ul className="curiosity-cards">
      {cards.map((card) => (
        <CuriosityCard key={card.title} {...card} />
      ))}
    </ul>
  );
}

function HeroCopy() {
  return (
    <div className="curiosity__copy">
      <p className="curiosity__kicker">Curiosity → Projects</p>
      <h2 id="curiosity-title" className="curiosity__title">
        I have a problem
        <br />
        with <em>curiosity.</em>
      </h2>
      <p className="curiosity__body">
        I don&apos;t really know how to leave an interesting problem alone. A question usually turns into a rabbit hole
        — understanding how something works, trying to build it, breaking it, figuring out why, and then trying again.
        That&apos;s how a lot of my projects start.
      </p>
      <CuriosityCards />
      <p className="curiosity__close">
        I like the part where <em className="curiosity__wonder">“I wonder if...”</em> becomes{' '}
        <em className="curiosity__built">“I built it.”</em>
      </p>
      <a className="curiosity__cta" href="#markets">
        Explore My Projects <span aria-hidden="true">→</span>
      </a>
    </div>
  );
}

export function CuriosityHero() {
  return (
    <section className="curiosity" aria-labelledby="curiosity-title">
      <div className="curiosity__stage">
        <CuriosityFlow />
        <HeroCopy />
      </div>
    </section>
  );
}
