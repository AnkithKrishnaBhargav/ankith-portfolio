import { useLayoutEffect, useRef, type ReactNode, type RefObject } from 'react';
import { ALLOC_SCALE, FIRM_NAMES, allocateSketch } from './allocate';
import { cases, type CaseId, type PlateLead } from './content';
function useSketch<T extends HTMLElement>(
  ref: RefObject<T | null>,
  paint: (root: HTMLElement, p: number) => void,
) {
  const paintRef = useRef(paint);
  useLayoutEffect(() => {
    paintRef.current = paint;
  });
  useLayoutEffect(() => {
    const root = ref.current;
    const track = root?.closest<HTMLElement>('.case__track');
    if (!root || !track) return;
    const onP = (event: Event) => {
      paintRef.current(root, (event as CustomEvent<number>).detail);
    };
    track.addEventListener('case-p', onP);
    const initial = Number(track.style.getPropertyValue('--p'));
    paintRef.current(root, Number.isFinite(initial) ? initial : 0);
    return () => track.removeEventListener('case-p', onP);
  }, [ref]);
}

function CarbonSketch() {
  const ref = useRef<HTMLDivElement>(null);
  useSketch(ref, (root, p) => {
    const sketch = allocateSketch(p);
    const alpha = root.querySelector<HTMLElement>('[data-alpha]');
    const cap = root.querySelector<HTMLElement>('[data-cap]');
    if (alpha) alpha.textContent = sketch.alpha.toFixed(2);
    if (cap) cap.textContent = `${sketch.capPct}%`;
    const sets = [
      ['u', sketch.util, sketch.jainUtil],
      ['n', sketch.nash, sketch.jainNash],
      ['e', sketch.egal, sketch.jainEgal],
    ] as const;
    for (const [key, values, index] of sets) {
      values.forEach((value, i) => {
        const bar = root.querySelector<HTMLElement>(`[data-bar="${key}-${i}"]`);
        if (bar) bar.style.width = `${Math.min(100, (value / ALLOC_SCALE) * 100).toFixed(2)}%`;
      });
      const j = root.querySelector<HTMLElement>(`[data-j="${key}"]`);
      if (j) j.textContent = index.toFixed(2);
    }
  });

  return (
    <div ref={ref} className="alloc" data-sketch="carbon">
      <p className="alloc__mix num">
        <span className="alloc__tag">Sketch</span>
        <span>
          α <span data-alpha>0.15</span>
        </span>
        <span>
          cap <span data-cap>22%</span> of their demand
        </span>
      </p>
      <p className="alloc__legend">
        <span>
          <i className="swatch swatch--util" aria-hidden="true" />
          Utilitarian
        </span>
        <span>
          <i className="swatch swatch--nash" aria-hidden="true" />
          Nash
        </span>
        <span>
          <i className="swatch swatch--egal" aria-hidden="true" />
          Egalitarian
        </span>
      </p>
      <div className="alloc__firms">
        {FIRM_NAMES.map((name, i) => (
          <div className="alloc__firm" key={name}>
            <span className="alloc__name">{name}</span>
            <span className="alloc__track">
              <span className="bar bar--util" data-bar={`u-${i}`} />
            </span>
            <span className="alloc__track">
              <span className="bar bar--nash" data-bar={`n-${i}`} />
            </span>
            <span className="alloc__track">
              <span className="bar bar--egal" data-bar={`e-${i}`} />
            </span>
          </div>
        ))}
      </div>
      <p className="alloc__jain num">
        <span className="alloc__tag">Sketch Jain</span>
        <span>
          <i className="swatch swatch--util" aria-hidden="true" />
          Utilitarian <span data-j="u">0.00</span>
        </span>
        <span>
          <i className="swatch swatch--nash" aria-hidden="true" />
          Nash <span data-j="n">0.00</span>
        </span>
        <span>
          <i className="swatch swatch--egal" aria-hidden="true" />
          Egalitarian <span data-j="e">0.00</span>
        </span>
      </p>
    </div>
  );
}

const EVAC = {
  cols: 13,
  rows: 8,
  hazard: { c: 4, r: 2 },
  safe: { c: 12, r: 1 },
  path: [
    [0, 6],
    [1, 6],
    [2, 6],
    [3, 6],
    [4, 6],
    [5, 6],
    [6, 6],
    [7, 6],
    [8, 6],
    [9, 6],
    [10, 6],
    [11, 6],
    [11, 5],
    [11, 4],
    [11, 3],
    [12, 3],
    [12, 2],
    [12, 1],
  ],
} as const;

function cellPoint(c: number, r: number): [number, number] {
  return [c * 10 + 5, r * 10 + 5];
}

function EvacSketch() {
  const ref = useRef<HTMLDivElement>(null);
  useSketch(ref, (root, p) => {
    const radius = 0.5 + p * 4.4;
    root.querySelectorAll<SVGRectElement>('[data-cell]').forEach((cell) => {
      const c = Number(cell.dataset.c);
      const r = Number(cell.dataset.r);
      const dist = Math.hypot(c - EVAC.hazard.c, r - EVAC.hazard.r);
      const hazard = dist <= radius;
      const safe = c === EVAC.safe.c && r === EVAC.safe.r;
      if (hazard && !safe) {
        cell.setAttribute('fill', '#292827');
        cell.setAttribute('fill-opacity', (0.4 + 0.6 * (1 - dist / radius)).toFixed(3));
        cell.setAttribute('stroke', 'none');
      } else if (safe) {
        cell.setAttribute('fill', '#d4c7ff');
        cell.setAttribute('fill-opacity', '1');
        cell.setAttribute('stroke', 'none');
      } else {
        cell.setAttribute('fill', '#ffffff');
        cell.setAttribute('fill-opacity', '1');
        cell.setAttribute('stroke', '#e3e3e2');
      }
    });

    const last = EVAC.path.length - 1;
    const t = p * last;
    const i = Math.min(last - 1, Math.floor(t));
    const f = Math.min(1, t - i);
    const from = EVAC.path[i];
    const to = EVAC.path[Math.min(last, i + 1)];
    const walked = EVAC.path.slice(0, i + 1).map(([c, r]) => cellPoint(c, r));
    const tip: [number, number] = [
      from[0] + (to[0] - from[0]) * f,
      from[1] + (to[1] - from[1]) * f,
    ];
    walked.push(cellPoint(tip[0], tip[1]));
    const line = root.querySelector<SVGPolylineElement>('[data-walk]');
    if (line) line.setAttribute('points', walked.map(([x, y]) => `${x},${y}`).join(' '));
    const agent = root.querySelector<SVGCircleElement>('[data-agent]');
    if (agent) {
      const [x, y] = cellPoint(tip[0], tip[1]);
      agent.setAttribute('cx', String(x));
      agent.setAttribute('cy', String(y));
    }
  });

  const route = EVAC.path.map(([c, r]) => cellPoint(c, r).join(',')).join(' ');
  const cells: ReactNode[] = [];
  for (let r = 0; r < EVAC.rows; r++) {
    for (let c = 0; c < EVAC.cols; c++) {
      cells.push(
        <rect
          key={`${c}-${r}`}
          data-cell=""
          data-c={c}
          data-r={r}
          x={c * 10 + 1}
          y={r * 10 + 1}
          width={8}
          height={8}
          rx={1.4}
          fill="#ffffff"
          stroke="#e3e3e2"
        />,
      );
    }
  }

  return (
    <div ref={ref} className="sketch sketch--evac" data-sketch="evacuation">
      <svg viewBox={`0 0 ${EVAC.cols * 10} ${EVAC.rows * 10}`} aria-hidden="true">
        {cells}
        <polyline points={route} fill="none" stroke="#e3e3e2" strokeWidth={1.6} strokeLinejoin="round" strokeLinecap="round" />
        <polyline data-walk="" points="" fill="none" stroke="#292827" strokeWidth={1.8} strokeLinejoin="round" strokeLinecap="round" />
        <circle data-agent="" r={2.4} fill="#292827" />
      </svg>
      <p className="sketch__key">
        <span>
          <i className="swatch swatch--nash" aria-hidden="true" />
          Hazard
        </span>
        <span>
          <i className="swatch swatch--route" aria-hidden="true" />
          Route
        </span>
        <span>
          <i className="swatch swatch--egal" aria-hidden="true" />
          Safe
        </span>
      </p>
    </div>
  );
}

const SOLAR_PANELS = 7;
const SOLAR_GROUND = 132;

function panelPower(i: number) {
  return Math.sin(Math.PI * ((i + 0.5) / SOLAR_PANELS));
}

function panelMiss(i: number) {
  const shifted = Math.min(SOLAR_PANELS - 1, i + 1);
  return panelPower(shifted) * 0.58;
}

function SolarSketch() {
  const ref = useRef<HTMLDivElement>(null);
  useSketch(ref, (root, p) => {
    const ease = p * p * (3 - 2 * p);
    const sunX = 40 + p * 240;
    const sunY = 78 - Math.sin(Math.PI * p) * 52;
    const sun = root.querySelector<SVGCircleElement>('[data-sun]');
    if (sun) {
      sun.setAttribute('cx', sunX.toFixed(1));
      sun.setAttribute('cy', sunY.toFixed(1));
    }
    const forecast: string[] = [];
    for (let i = 0; i < SOLAR_PANELS; i++) {
      const passed = Math.min(1, Math.max(0, (p * SOLAR_PANELS - i + 0.35) / 0.7));
      const output = panelPower(i) * passed;
      const predicted = panelMiss(i) + (panelPower(i) - panelMiss(i)) * ease;
      const x = 36 + i * 38;
      const bar = root.querySelector<SVGRectElement>(`[data-out="${i}"]`);
      const h = output * 46;
      if (bar) {
        bar.setAttribute('y', (SOLAR_GROUND - 22 - h).toFixed(1));
        bar.setAttribute('height', h.toFixed(1));
      }
      forecast.push(`${x + 12},${(SOLAR_GROUND - 22 - predicted * 46).toFixed(1)}`);
    }
    const line = root.querySelector<SVGPolylineElement>('[data-forecast]');
    if (line) line.setAttribute('points', forecast.join(' '));
    const state = root.querySelector<HTMLElement>('[data-state]');
    if (state) state.textContent = p < 0.34 ? 'Rising' : p < 0.72 ? 'New site' : 'Held';
  });

  return (
    <div ref={ref} className="sketch sketch--solar" data-sketch="solar">
      <p className="book__state" data-state>
        Rising
      </p>
      <svg viewBox="0 0 320 156" aria-hidden="true">
        <path d="M40 78 Q160 8 280 78" fill="none" stroke="#e3e3e2" strokeWidth="1" />
        <circle data-sun="" cx="40" cy="78" r="9" fill="#d4c7ff" stroke="#292827" strokeWidth="1.4" />
        <line x1="24" y1={SOLAR_GROUND} x2="296" y2={SOLAR_GROUND} stroke="#e3e3e2" strokeWidth="1" />
        {Array.from({ length: SOLAR_PANELS }, (_, i) => {
          const x = 36 + i * 38;
          return (
            <g key={i}>
              <rect data-out={i} x={x + 8} y={SOLAR_GROUND - 22} width="8" height="0" rx="1" fill="#292827" />
              <rect x={x} y={SOLAR_GROUND - 18} width="24" height="14" rx="1.5" fill="#292827" />
              <rect x={x + 2} y={SOLAR_GROUND - 16} width="20" height="10" rx="1" fill="#d4c7ff" />
            </g>
          );
        })}
        <polyline
          data-forecast=""
          points=""
          fill="none"
          stroke="#666666"
          strokeWidth="1.8"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
      <p className="sketch__key">
        <span>
          <i className="swatch swatch--nash" aria-hidden="true" />
          Output
        </span>
        <span>
          <i className="swatch swatch--route" aria-hidden="true" />
          Forecast
        </span>
        <span>
          <i className="swatch swatch--util" aria-hidden="true" />
          Sun
        </span>
      </p>
    </div>
  );
}

const BIDS_CALM = [34, 48, 62, 76, 88, 96, 90, 72];
const ASKS_CALM = [72, 90, 96, 88, 76, 62, 48, 34];
const BIDS_SHOCK = [16, 20, 18, 12, 8, 5, 3, 1];
const ASKS_SHOCK = [6, 14, 28, 22, 40, 30, 18, 12];

const BOOK_PHASES = ['Calm', 'Sell-off', 'Liquidity freeze', 'Volatility spike', 'Panic'] as const;

function bookPhase(p: number): number {
  if (p < 0.18) return 0;
  if (p < 0.42) return 1;
  if (p < 0.66) return 2;
  if (p < 0.86) return 3;
  return 4;
}

function BookSketch() {
  const ref = useRef<HTMLDivElement>(null);
  useSketch(ref, (root, p) => {
    const gap = 10 + p * 52;
    const center = 160;
    const slot = 15;
    const baseline = 112;
    const wobble = (i: number) => Math.sin(i * 1.9 + 0.4) * 14 * p * p;
    const place = (side: 'b' | 'a', calm: number[], shock: number[]) => {
      calm.forEach((from, i) => {
        const h = Math.max(2, from + (shock[i] - from) * p + wobble(side === 'b' ? i : i + 3));
        const x = side === 'b' ? center - gap / 2 - (8 - i) * slot : center + gap / 2 + i * slot;
        const bar = root.querySelector<SVGRectElement>(`[data-bar="${side}-${i}"]`);
        if (!bar) return;
        bar.setAttribute('x', x.toFixed(1));
        bar.setAttribute('y', (baseline - h).toFixed(1));
        bar.setAttribute('height', h.toFixed(1));
      });
    };
    place('b', BIDS_CALM, BIDS_SHOCK);
    place('a', ASKS_CALM, ASKS_SHOCK);
    const state = root.querySelector<HTMLElement>('[data-state]');
    if (state) state.textContent = BOOK_PHASES[bookPhase(p)];
    const figure = root.closest('figure');
    figure?.querySelectorAll<HTMLElement>('.chip').forEach((chip, i) => {
      const on = bookPhase(p) >= i + 1 ? '1' : '0';
      if (chip.dataset.on !== on) chip.dataset.on = on;
    });
  });

  return (
    <div ref={ref} className="sketch sketch--book" data-sketch="markets">
      <p className="book__state" data-state>
        Calm
      </p>
      <svg viewBox="0 0 320 120" aria-hidden="true">
        <line x1="8" y1="112" x2="312" y2="112" stroke="#e3e3e2" strokeWidth="1" />
        {BIDS_CALM.map((_, i) => (
          <rect key={`b${i}`} data-bar={`b-${i}`} width="11" height="40" fill="#292827" rx="1" />
        ))}
        {ASKS_CALM.map((_, i) => (
          <rect key={`a${i}`} data-bar={`a-${i}`} width="11" height="40" fill="#666666" rx="1" />
        ))}
      </svg>
      <p className="book__axis">
        <span>Bid</span>
        <span>Ask</span>
      </p>
    </div>
  );
}

function PlateLeadView({ lead, solar }: { lead: PlateLead; solar?: boolean }) {
  switch (lead.kind) {
    case 'figures':
      return (
        <ul className={solar ? 'plate__figs solar' : 'plate__figs'}>
          {lead.figures.map((f, i) => (
            <li key={f.value} className="fig" data-i={i}>
              <span className="display num fig__v">{f.value}</span>
              <span className="fig__l">{f.label}</span>
            </li>
          ))}
        </ul>
      );
    case 'chips':
      return (
        <div>
          <p className="plate__k">{lead.label}</p>
          <ul className="chips">
            {lead.items.map((item, i) => (
              <li key={item} className="chip" data-i={i}>
                <code>{item}</code>
              </li>
            ))}
          </ul>
        </div>
      );
  }
}

export function CaseVisual({ id }: { id: CaseId }) {
  const plate = cases[id].plate;
  return (
    <figure className="visual" data-figure={id}>
      {plate.lead && <PlateLeadView lead={plate.lead} solar={id === 'solar'} />}
      {id === 'carbon' && <CarbonSketch />}
      {id === 'solar' && <SolarSketch />}
      {id === 'evacuation' && <EvacSketch />}
      {id === 'markets' && <BookSketch />}
      {plate.caption && <figcaption className="plate__cap">{plate.caption}</figcaption>}
    </figure>
  );
}

export function CaseFacts({ id }: { id: CaseId }) {
  return (
    <dl className="plate__rows">
      {cases[id].plate.rows.map((row) => (
        <div key={row.k} className="plate__row">
          <dt>{row.k}</dt>
          {row.items ? (
            <dd>
              <ul className="plate__chips">
                {row.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </dd>
          ) : Array.isArray(row.v) ? (
            <dd>
              <ul className="plate__lines num">
                {row.v.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </dd>
          ) : (
            <dd>{row.v}</dd>
          )}
        </div>
      ))}
    </dl>
  );
}
