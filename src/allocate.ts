// Sketch allocator for five fictional firms. Not the BRSR extract and not a Jain score from the paper.
// Methods follow the lab: min-max need and responsibility, Nash by bisection, utilitarian fill by
// descending responsibility, egalitarian max-min water-fill. Beta stays at the stated default, 0.1.
// Scroll progress mixes the need weight (alpha) and the cap.

export const FIRM_NAMES = ['A', 'B', 'C', 'D', 'E'] as const;

const FIRMS = [
  { scope1: 90, scope2: 30 },
  { scope1: 20, scope2: 80 },
  { scope1: 50, scope2: 50 },
  { scope1: 10, scope2: 40 },
  { scope1: 77, scope2: 18 },
] as const;

const BETA = 0.1;

const demand = FIRMS.map((f) => f.scope2);
const responsibility = FIRMS.map((f) => f.scope1 + f.scope2);
const floors = demand.map((d) => BETA * d);
const ceilings = demand.slice();
const demandSum = demand.reduce((s, d) => s + d, 0);

export const ALLOC_SCALE = Math.max(...ceilings);

function minMax(values: readonly number[]): number[] {
  const lo = Math.min(...values);
  const hi = Math.max(...values);
  const span = hi - lo || 1;
  return values.map((v) => (v - lo) / span);
}

const needN = minMax(demand);
const respN = minMax(responsibility);

function sum(xs: readonly number[]): number {
  return xs.reduce((s, x) => s + x, 0);
}

export function jain(xs: readonly number[]): number {
  const total = sum(xs);
  const squares = xs.reduce((s, x) => s + x * x, 0);
  return (total * total) / (xs.length * squares);
}

function utilitarian(cap: number): number[] {
  const x = floors.slice();
  let left = cap - sum(x);
  const order = responsibility
    .map((_, i) => i)
    .sort((a, b) => responsibility[b] - responsibility[a] || a - b);
  for (const i of order) {
    if (left <= 1e-9) break;
    const add = Math.min(Math.max(0, ceilings[i] - x[i]), left);
    x[i] += add;
    left -= add;
  }
  return x;
}

function egalitarian(cap: number): number[] {
  const x = floors.slice();
  let left = cap - sum(x);
  for (let step = 0; step < 40 && left > 1e-8; step++) {
    let lowest = Infinity;
    const at: number[] = [];
    for (let i = 0; i < x.length; i++) {
      if (x[i] >= ceilings[i] - 1e-8) continue;
      if (x[i] < lowest - 1e-8) {
        lowest = x[i];
        at.length = 0;
        at.push(i);
      } else if (Math.abs(x[i] - lowest) <= 1e-8) {
        at.push(i);
      }
    }
    if (at.length === 0) break;
    let next = Infinity;
    for (let i = 0; i < x.length; i++) {
      if (x[i] > lowest + 1e-8) next = Math.min(next, x[i]);
    }
    for (const i of at) next = Math.min(next, ceilings[i]);
    const rise = Math.min(next - lowest, left / at.length);
    if (!(rise > 1e-12)) break;
    for (const i of at) x[i] += rise;
    left -= rise * at.length;
  }
  return x;
}

function nash(weights: readonly number[], cap: number): number[] {
  const n = weights.length;
  const alloc = (lambda: number) => {
    const x = new Array<number>(n);
    for (let i = 0; i < n; i++) {
      x[i] =
        weights[i] <= 1e-12
          ? floors[i]
          : Math.min(ceilings[i], Math.max(floors[i], weights[i] / lambda));
    }
    return x;
  };
  let lo = 1e-9;
  let hi = 1e8;
  for (let k = 0; k < 80; k++) {
    const mid = (lo + hi) / 2;
    if (sum(alloc(mid)) > cap) lo = mid;
    else hi = mid;
  }
  return alloc(hi);
}

export type SketchAlloc = {
  alpha: number;
  capPct: number;
  util: number[];
  nash: number[];
  egal: number[];
  jainUtil: number;
  jainNash: number;
  jainEgal: number;
};

export function allocateSketch(progress: number): SketchAlloc {
  const p = Math.min(1, Math.max(0, progress));
  const alpha = 0.15 + p * 0.85;
  const capFrac = 0.22 + p * 0.5;
  const cap = capFrac * demandSum;
  const weights = needN.map((need, i) => alpha * need + (1 - alpha) * respN[i]);
  const util = utilitarian(cap);
  const nsw = nash(weights, cap);
  const egal = egalitarian(cap);
  return {
    alpha,
    capPct: Math.round(capFrac * 100),
    util,
    nash: nsw,
    egal,
    jainUtil: jain(util),
    jainNash: jain(nsw),
    jainEgal: jain(egal),
  };
}
