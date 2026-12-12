import { useLayoutEffect, useRef } from 'react';
import { Tilt } from './tilt';

const steps = [
  {
    n: '1',
    title: 'Research\n& Explore',
    icon: 'search' as const,
    note: 'there has to be\na better way...',
    place: 'n1',
  },
  {
    n: '2',
    title: 'Build\na prototype',
    icon: 'wrench' as const,
    note: 'let me try\nbuilding it myself',
    place: 'n2',
  },
  {
    n: '3',
    title: 'Break it\n(usually does)',
    icon: 'bug' as const,
    note: 'okay... why\ndid that happen?',
    place: 'n3',
  },
  {
    n: '4',
    title: 'Understand\n& Improve',
    icon: 'bulb' as const,
    note: 'what did I miss?\ncan this be better?',
    place: 'n4',
  },
  {
    n: '5',
    title: 'Ship it',
    icon: 'rocket' as const,
    note: 'now make it\nactually useful?',
    place: 'n5',
  },
] as const;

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

function FlowNode({
  n,
  title,
  icon,
  className,
}: {
  n?: string;
  title: string;
  icon?: (typeof steps)[number]['icon'];
  className?: string;
}) {
  return (
    <Tilt className={className ? `flow-node ${className}` : 'flow-node'}>
      {n && <span className="flow-node__n">{n}</span>}
      {icon && (
        <span className="flow-node__icon">
          <Glyph name={icon} />
        </span>
      )}
      <span className="flow-node__title">
        {title.split('\n').map((line, index, lines) => (
          <span key={line}>
            {line}
            {index < lines.length - 1 && <br />}
          </span>
        ))}
      </span>
    </Tilt>
  );
}

/** Leaves the source, then runs into the target along its own horizontal midline so the stroke stays under the note. */
function curve(from: { x: number; y: number }, to: { x: number; y: number }) {
  const midY = (from.y + to.y) / 2;
  return `M ${from.x.toFixed(1)} ${from.y.toFixed(1)} C ${from.x.toFixed(1)} ${midY.toFixed(1)}, ${to.x.toFixed(1)} ${to.y.toFixed(1)}, ${to.x.toFixed(1)} ${to.y.toFixed(1)}`;
}

function FlowConnector() {
  const svgRef = useRef<SVGSVGElement>(null);

  useLayoutEffect(() => {
    const svg = svgRef.current;
    const root = svg?.parentElement;
    if (!svg || !root) return;

    const draw = () => {
      const box = root.getBoundingClientRect();
      if (box.width < 2 || box.height < 2) return;
      const point = (el: Element, ax: number, ay: number) => {
        const rect = el.getBoundingClientRect();
        return {
          x: ((rect.left + rect.width * ax - box.left) / box.width) * 1000,
          y: ((rect.top + rect.height * ay - box.top) / box.height) * 680,
        };
      };
      const ask = root.querySelector('.flow-node--ask');
      const nodes = [...root.querySelectorAll('.flow-slot .flow-node')];
      const paths = [...svg.querySelectorAll<SVGPathElement>('.flow-paths--narrow path')];
      const back = svg.querySelector<SVGPathElement>('.flow-return--narrow');
      if (!ask || nodes.length < 5 || paths.length < 5 || !back) return;

      const links: Array<[{ x: number; y: number }, { x: number; y: number }]> = [
        [point(ask, 1, 0.55), point(nodes[0], 0, 0.55)],
        [point(nodes[0], 0.55, 1), point(nodes[1], 0, 0.45)],
        [point(nodes[1], 0.35, 1), point(nodes[2], 1, 0.4)],
        [point(nodes[3], 0.75, 1), point(nodes[4], 0, 0.5)],
      ];
      links.forEach(([from, to], index) => {
        const pathIndex = index < 3 ? index : index + 1;
        paths[pathIndex].setAttribute('d', curve(from, to));
      });

      const aroundNote = point(nodes[2], 1, 0.78);
      const intoFourth = point(nodes[3], 1, 0.62);
      const outside = Math.max(aroundNote.x, intoFourth.x) + 36;
      paths[3].setAttribute(
        'd',
        `M ${aroundNote.x.toFixed(1)} ${aroundNote.y.toFixed(1)} C ${outside.toFixed(1)} ${aroundNote.y.toFixed(1)}, ${outside.toFixed(1)} ${intoFourth.y.toFixed(1)}, ${intoFourth.x.toFixed(1)} ${intoFourth.y.toFixed(1)}`,
      );

      const start = point(nodes[4], 0.25, 1);
      const end = point(ask, 0.4, 1);
      const gutter = Math.max(16, point(nodes[3], 0, 0.5).x - 56);
      back.setAttribute(
        'd',
        `M ${start.x.toFixed(1)} ${start.y.toFixed(1)} C ${gutter.toFixed(1)} ${(start.y + 24).toFixed(1)}, ${gutter.toFixed(1)} ${(end.y + 36).toFixed(1)}, ${end.x.toFixed(1)} ${end.y.toFixed(1)}`,
      );
    };

    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  return (
    <svg ref={svgRef} className="flow-svg" viewBox="0 0 1000 680" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="flow-stroke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#39E6C0" />
          <stop offset="1" stopColor="#A66CFF" />
        </linearGradient>
        <linearGradient id="flow-return" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#A66CFF" />
          <stop offset="1" stopColor="#39E6C0" />
        </linearGradient>
        <filter id="flow-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="2.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <marker id="flow-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 1.4 L8.2 5 L0 8.6" fill="none" stroke="#39E6C0" strokeWidth="1.3" />
        </marker>
      </defs>
      <g
        className="flow-paths flow-paths--wide"
        fill="none"
        stroke="url(#flow-stroke)"
        strokeWidth="1.25"
        opacity="0.7"
        markerEnd="url(#flow-arrow)"
        filter="url(#flow-glow)"
      >
        <path d="M290 108 C 360 78, 410 62, 455 70" />
        <path d="M590 100 C 640 125, 670 155, 655 190" />
        <path d="M630 245 C 590 285, 540 310, 510 330" />
        <path d="M450 390 C 400 425, 370 450, 350 475" />
        <path d="M300 530 C 250 555, 220 575, 210 600" />
      </g>
      <path
        className="flow-return flow-return--wide"
        d="M180 620 C 40 540, 30 280, 150 130"
        fill="none"
        stroke="url(#flow-return)"
        strokeWidth="1.25"
        opacity="0.55"
        markerEnd="url(#flow-arrow)"
        filter="url(#flow-glow)"
      />
      <g
        className="flow-paths flow-paths--narrow"
        fill="none"
        stroke="url(#flow-stroke)"
        strokeWidth="1.25"
        opacity="0.7"
        markerEnd="url(#flow-arrow)"
        filter="url(#flow-glow)"
      >
        <path d="M300 78 C 380 90, 430 120, 455 155" />
        <path d="M640 210 C 700 235, 720 255, 680 275" />
        <path d="M600 330 C 540 355, 490 375, 450 395" />
        <path d="M360 440 C 300 465, 260 485, 240 510" />
        <path d="M320 545 C 380 570, 450 590, 490 610" />
      </g>
      <path
        className="flow-return flow-return--narrow"
        d="M360 650 C 80 580, 40 220, 180 80"
        fill="none"
        stroke="url(#flow-return)"
        strokeWidth="1.25"
        opacity="0.55"
        markerEnd="url(#flow-arrow)"
        filter="url(#flow-glow)"
      />
    </svg>
  );
}

function CuriosityFlow() {
  return (
    <div className="curiosity__flow">
      <FlowConnector />
      <p className="note note--question">A random question</p>
      <FlowNode className="flow-node--ask" title="What if...?" />
      {steps.map((step) => (
        <div key={step.n} className={`flow-slot flow-slot--${step.place}`}>
          <p className={`note note--${step.place}`}>{step.note}</p>
          <FlowNode n={step.n} title={step.title} icon={step.icon} />
        </div>
      ))}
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
