// Single content module. Every line here traces to context.md.
// Both compositions (Landscape, Portrait) read from this file only.

import portraitSrc from '../assets/ankith-portrait.jpg';
import resumeHref from '../assets/Ankith_Krishna_Bhargav_Resume.pdf?url';

export const person = {
  name: 'Ankith Krishna Bhargav',
  location: 'Bengaluru, India',
  role: 'Final-year B.E. student in Artificial Intelligence and Machine Learning',
  mark: 'AIML Engineer',
  school: 'BMS College of Engineering, Bengaluru',
  portrait: {
    src: portraitSrc,
    alt: 'Ankith Krishna Bhargav',
    width: 751,
    height: 994,
  },
} as const;

export const intro = {
  open: 'Open to AI/ML roles & research',
  title: 'Artificial Intelligence & Machine Learning Engineer',
  headlineLead: 'I build AI for when things',
  headlinePhrases: [
    'get unpredictable.',
    'stop being fair.',
    'start to break.',
    'need to scale.',
  ],
  edu: 'Final-year B.E. AIML undergraduate at BMSCE.',
  body: 'I’m drawn to problems where the textbook answer stops working: when the data turns noisy, conditions shift mid-run, or “fair” and “efficient” pull in opposite directions. I work across machine learning, NLP and generative AI, and I take ideas past the notebook, through data, models and evaluation, into systems that hold up when someone actually uses them.',
  pubCard: {
    title: 'When an idea holds up, I write it up.',
    sub: 'Two papers published in 2026, at IEEE and IJASI',
    cta: 'Read the papers',
    href: '#publications',
  },
} as const;

export type Key = {
  value: string;
  label: string;
};

export const keys: readonly Key[] = [
  { value: '9.36', label: 'CGPA' },
  { value: 'Bangalore', label: 'Location' },
  { value: 'B.E - AIML', label: 'BMSCE' },
];

export type CaseId = 'carbon' | 'solar' | 'evacuation' | 'markets';

export type ChapterId =
  | CaseId
  | 'experience'
  | 'publications'
  | 'archive'
  | 'record'
  | 'contact';

export type Link = { label: string; href: string };

export type Chapter = {
  id: ChapterId;
  short: string;
  kicker: string;
  title: string;
  subtitle?: string;
  meta: readonly string[];
  link?: Link;
  paper?: Link;
  publishedLink?: Link;
};

export const chapters: readonly Chapter[] = [
  {
    id: 'experience',
    short: 'Experience',
    kicker: 'Experience',
    title: 'Trainee AI Analyst Intern, MathCo (The Math Company)',
    meta: ['June 2026 – September 2026'],
  },
  {
    id: 'publications',
    short: 'Publications',
    kicker: 'Publications',
    title: 'Research, written up.',
    meta: [],
  },
  {
    id: 'markets',
    short: 'Liquidity',
    kicker: '01 · Liquidity',
    title: 'As the book thins',
    subtitle: 'Liquidity Lab: how electronic markets break',
    meta: ['Ongoing', 'IJASI paper'],
    link: {
      label: 'Liquidity_Simulation',
      href: 'https://github.com/AnkithKrishnaBhargav/Liquidity_Simulation',
    },
    paper: {
      label: 'IJASI paper',
      href: 'https://drive.google.com/file/d/19K4SyiHBeWw9s7q9oDLaBdnwU1767gxz/view?usp=drive_link',
    },
    publishedLink: {
      label: 'DOI',
      href: 'https://doi.org/10.5281/zenodo.24300586',
    },
  },
  {
    id: 'solar',
    short: 'Solar',
    kicker: '02 · Solar',
    title: 'A forecast that travels',
    subtitle:
      'Solar power output prediction using PSO-optimised LSTM with CUDA-accelerated training',
    meta: ['IEEE paper'],
    link: {
      label: 'SolarOutput_LSTM_CUDA',
      href: 'https://github.com/AnkithKrishnaBhargav/SolarOutput_LSTM_CUDA',
    },
    paper: {
      label: 'IEEE paper',
      href: 'https://drive.google.com/file/d/1yAqXACZc46imeZiM6Bzgz5QiZVSLTsTA/view?usp=drive_link',
    },
    publishedLink: {
      label: 'IEEE Xplore',
      href: 'https://ieeexplore.ieee.org/document/11765336',
    },
  },
  {
    id: 'carbon',
    short: 'Carbon',
    kicker: '03 · Carbon',
    title: 'At the limit',
    subtitle: 'Fair allocation of carbon credits under emissions heterogeneity',
    meta: ['Draft paper'],
    link: {
      label: 'Carbon_Credits_allocation',
      href: 'https://github.com/AnkithKrishnaBhargav/Carbon_Credits_allocation',
    },
    paper: {
      label: 'Draft paper',
      href: 'https://drive.google.com/file/d/1kmshpYIib6k7k-mBQUZ8Dxhrh8TwCBZe/view?usp=drive_link',
    },
  },
  {
    id: 'evacuation',
    short: 'Evacuation',
    kicker: '04 · Evacuation',
    title: 'A route still open',
    subtitle: 'Disaster evacuation optimisation agent',
    meta: ['GitHub project'],
    link: {
      label: 'Disaster_Evacuation_agent',
      href: 'https://github.com/AnkithKrishnaBhargav/Disaster_Evacuation_agent',
    },
  },
  {
    id: 'archive',
    short: 'Archive',
    kicker: 'Archive',
    title: 'Smaller things I’ve built.',
    meta: [],
    link: {
      label: 'github.com/AnkithKrishnaBhargav',
      href: 'https://github.com/AnkithKrishnaBhargav',
    },
  },
  {
    id: 'record',
    short: 'Record',
    kicker: 'Record',
    title: 'Education, and beyond',
    meta: [],
  },
  {
    id: 'contact',
    short: 'Contact',
    kicker: 'Contact',
    title: 'Write, call, or read the resume.',
    meta: [],
  },
];

export const chapterIds: readonly ChapterId[] = chapters.map((c) => c.id);

/* ---------- Cases: a short result, plus a plate that holds the figure and the table ---------- */

export type Beat = { label: string; text: string };

export type PlateLead =
  | { kind: 'figures'; figures: readonly { value: string; label: string }[] }
  | { kind: 'chips'; label: string; items: readonly string[] };

export type PlateRow = { k: string; v?: string | readonly string[]; items?: readonly string[] };

export type Plate = {
  lead?: PlateLead;
  rows: readonly PlateRow[];
  caption?: string;
};

export type Case = { plate: Plate };

export const cases: Record<CaseId, Case> = {
  carbon: {
    plate: {
      rows: [
        {
          k: 'About',
          v: 'A scarce carbon-credit cap has to be shared across listed firms whose emissions are nothing alike. It designs the allocation. It is not a trading venue.',
        },
        {
          k: 'Happening',
          v: 'SEBI BRSR Scope 1 and Scope 2 for about 1,200 firms are weighted by operational need and responsibility, then split under Nash social welfare, between a fairness floor and a demand ceiling.',
        },
        {
          k: 'Gained',
          v: 'On the full extract, Jain’s index places that share between a utilitarian split and an egalitarian one.',
        },
        { k: 'Stack', items: ['Python', 'FastAPI', 'pandas', 'NumPy', 'Pydantic', 'CVXPY'] },
      ],
      caption: 'Sketch of five fictional firms.',
    },
  },
  solar: {
    plate: {
      lead: {
        kind: 'figures',
        figures: [
          { value: '8.3×', label: 'GPU training speedup' },
          { value: '47%', label: 'Lower PSO fitness' },
        ],
      },
      rows: [
        {
          k: 'About',
          v: 'A forecast of photovoltaic output that has to hold on more than the site it was tuned for, without wasting the compute that trains it.',
        },
        {
          k: 'Happening',
          v: 'LSTM networks are tuned by particle swarm optimisation on PVDAQ and real-world photovoltaic data. The search balances prediction error, cross-dataset generalisation, and training cost, and the training itself runs on CUDA.',
        },
        {
          k: 'Gained',
          v: 'An 8.3× GPU training speedup, 47% lower PSO fitness, and a more accurate forecast.',
        },
        { k: 'Stack', items: ['Python', 'PyTorch', 'CUDA', 'PSO'] },
      ],
    },
  },
  evacuation: {
    plate: {
      lead: {
        kind: 'figures',
        figures: [
          {
            value: '85–90%',
            label: 'Evacuation success, approximate, best Q-learning configuration',
          },
        ],
      },
      rows: [
        {
          k: 'About',
          v: 'A route to a safe zone that has to be learned while the hazard is still spreading and congestion is still shifting. A fixed path fails that.',
        },
        {
          k: 'Happening',
          v: 'A Q-learning agent moves on a grid from its own position, the nearest hazard, and the congestion level. It can step or wait. Pygame shows the run.',
        },
        {
          k: 'Gained',
          v: 'The best configuration reaches about 85–90% evacuation success across simulated disasters.',
        },
        { k: 'Stack', items: ['Python', 'Q-learning', 'Pygame'] },
      ],
    },
  },
  markets: {
    plate: {
      lead: {
        kind: 'chips',
        label: 'Shocks',
        items: ['sell_shock', 'liquidity_freeze', 'volatility_spike', 'market_panic'],
      },
      rows: [
        {
          k: 'About',
          v: 'A research platform for studying how liquidity disappears from electronic markets. A C++20 limit order book sits at the core, with a Python research layer and an interactive web app on top.',
        },
        {
          k: 'Happening',
          v: 'Market makers and momentum, liquidity, noise and institutional traders share a price-time-priority book with a PPO-trained market maker. The market is hit with sell-offs, liquidity freezes, volatility spikes and panics. Every run is seeded and replayable, and the web app checks each figure against its raw data.',
        },
        {
          k: 'Gained',
          v: [
            'Scales to 100,000 agents: 515,213 orders matched in 3.8 s (about 134k orders/s) in 619 MB.',
            'Across 25 runs per regime, freezes crashed the market 44% of the time and panics 64%; plain sell-offs never did.',
            'Under a sell shock, one market maker crashed in 20 of 20 runs; with two or more, 0 of 20.',
          ],
        },
        {
          k: 'Stack',
          items: [
            'C++20',
            'CMake',
            'Python',
            'PyTorch',
            'Gymnasium',
            'NumPy',
            'FastAPI',
            'Pydantic',
            'React',
            'TypeScript',
            'D3',
            'Vite',
          ],
        },
      ],
    },
  },
};

export const isCase = (id: ChapterId): id is CaseId => id in cases;

/* ---------- Experience ---------- */

export const experience: readonly Beat[] = [
  {
    label: 'Pipelines',
    text: 'Built LLM and NLP pipelines for semantic clustering, entity extraction, text classification, and retrieval-augmented generation.',
  },
  {
    label: 'Retrieval',
    text: 'Retrieval ran on embeddings and LLM inference: text preprocessing, embedding generation, semantic similarity, and retrieval workflows, with experiments across models and prompting.',
  },
  {
    label: 'Evaluation',
    text: 'Evaluated the pipelines on accuracy and precision, worked through the errors, and refined the models and retrieval from what they showed.',
  },
];

/* ---------- Publications ---------- */

export type Publication = {
  venue: string;
  status: 'Published' | 'Draft';
  title: string;
  authors: readonly string[];
  context: string;
  externalLinks?: readonly Link[];
  paper: Link;
  code: Link;
  projectHref: `#${CaseId}`;
};

export const publications: readonly Publication[] = [
  {
    venue: 'IEEE ICSIT 2026',
    status: 'Published',
    title: 'Solar Power Output Prediction Using PSO-Optimized LSTM with CUDA-Accelerated Training',
    authors: ['Abhijna S P', 'Ankith Krishna Bhargav', 'Abhay K R Gowda', 'Amogh K S'],
    context:
      '2026 International Conference on Sustainability, Innovation & Technology (ICSIT), Nagpur, 26–27 September 2026 · DOI 10.1109/ICSIT70359.2026.11765336',
    externalLinks: [
      { label: 'IEEE Xplore', href: 'https://ieeexplore.ieee.org/document/11765336' },
    ],
    paper: {
      label: 'Read paper',
      href: 'https://drive.google.com/file/d/1yAqXACZc46imeZiM6Bzgz5QiZVSLTsTA/view?usp=drive_link',
    },
    code: {
      label: 'Code',
      href: 'https://github.com/AnkithKrishnaBhargav/SolarOutput_LSTM_CUDA',
    },
    projectHref: '#solar',
  },
  {
    venue: 'IJASI 2026',
    status: 'Published',
    title:
      'A Review of Scalable Agent-Based Simulation Frameworks for Liquidity Collapse in Limit Order Book Markets',
    authors: ['Dhruva G. Shankar', 'Ankith Krishna Bhargav'],
    context:
      'International Journal of Advanced Scientific Innovation, Vol. 8, Issue 11, November 2026, ISSN 2582-8436 · DOI 10.5281/zenodo.24300586',
    externalLinks: [
      { label: 'IJASI', href: 'https://www.ijasi.org/index.php/ijasi/article/view/188' },
      { label: 'DOI', href: 'https://doi.org/10.5281/zenodo.24300586' },
    ],
    paper: {
      label: 'Read paper',
      href: 'https://drive.google.com/file/d/19K4SyiHBeWw9s7q9oDLaBdnwU1767gxz/view?usp=drive_link',
    },
    code: {
      label: 'Code',
      href: 'https://github.com/AnkithKrishnaBhargav/Liquidity_Simulation',
    },
    projectHref: '#markets',
  },
  {
    venue: 'Manuscript 2026',
    status: 'Draft',
    title: 'Fair allocation of carbon credits under emissions heterogeneity',
    authors: ['Ankith Krishna Bhargav'],
    context: 'Draft manuscript.',
    paper: {
      label: 'Read draft',
      href: 'https://drive.google.com/file/d/1kmshpYIib6k7k-mBQUZ8Dxhrh8TwCBZe/view?usp=drive_link',
    },
    code: {
      label: 'Code',
      href: 'https://github.com/AnkithKrishnaBhargav/Carbon_Credits_allocation',
    },
    projectHref: '#carbon',
  },
];

/* ---------- Archive ---------- */

const gh = (repo: string) => `https://github.com/AnkithKrishnaBhargav/${repo}`;

export type Repo = { name: string; href: string; summary: string; detail: string; stack: string };

export const archive = {
  described: [
    {
      name: 'Multi-Agent-Data-Transformer',
      href: gh('Multi-Agent-Data-Transformer'),
      summary:
        'Turns messy candidate data from ATS JSON, a GitHub profile, and free-text recruiter notes into one canonical profile per candidate, with provenance and a confidence score on every value.',
      detail:
        'Wrong-but-confident is treated as worse than honestly empty. The pipeline detects, extracts, normalises, merges, scores confidence, projects, and validates; phones go to E.164, dates to YYYY-MM, locations to ISO-3166 alpha-2, and skill names to one form.',
      stack: 'Python, pytest',
    },
    {
      name: 'Real-Time-Multilingual-Query-Handler',
      href: gh('Real-Time-Multilingual-Query-Handler_HiDevs'),
      summary:
        'A lightweight real-time multilingual support interface. It detects the input language, translates to English with local Helsinki-NLP / MarianMT models, and returns a canned support-style response.',
      detail:
        'No external translation API and no OpenAI key. Ships with Docker and Docker Compose, a GitHub Actions pytest run, and a Postman collection.',
      stack: 'FastAPI, langdetect, static HTML UI',
    },
  ] satisfies readonly Repo[],
  named: [
    'Resume_parsing',
    'Intelligent-Resume-Analyzer_HiDevs',
    'Internals_Basics',
    'AI-tool-',
    'AI_Projects',
  ].map((name) => ({ label: name.replace(/_HiDevs$/, ''), href: gh(name) })) satisfies readonly Link[],
  coursework: [
    { label: 'ALA-Algorithms', href: gh('ALA-Algorithms') },
    { label: 'Datastructures', href: gh('Datastructures') },
    { label: 'java_programming', href: gh('java_programming') },
  ] satisfies readonly Link[],
};

/* ---------- Record ---------- */

export type Entry = { when: string; what: string; where?: string; detail: string | readonly string[] };

export const record: { title: string; entries: readonly Entry[] }[] = [
  {
    title: 'Education',
    entries: [
      {
        when: 'Expected 2027',
        what: 'B.E. in Artificial Intelligence and Machine Learning',
        where: 'BMS College of Engineering, Bengaluru',
        detail: 'CGPA 9.36 / 10',
      },
      {
        when: '2023',
        what: 'XII, Pre-University College',
        where: 'The Learning Centre, Mangalore',
        detail: [
          'Karnataka PUC · 93.5% overall · 95% PCMC',
          'JEE Mains 96.41 percentile',
          'KCET rank 2204',
        ],
      },
    ],
  },
  {
    title: 'Beyond the classroom',
    entries: [
      {
        when: '2025-present',
        what: 'Captain, BMS College Cricket team',
        detail: 'Led match strategy, squad coordination, and on-field decision-making.',
      },
      {
        when: '2024',
        what: 'NVIDIA AI Summit',
        detail: 'Explored real-world AI applications across industries.',
      },
      {
        when: 'Member',
        what: 'IEEE Computer Society, BMSCE',
        detail: 'Active member. Technical discussions and workshops.',
      },
    ],
  },
];

export const skills = {
  lead: 'Skills',
  groups: [
    { label: 'Programming', items: ['C', 'C++', 'Python', 'CUDA'] },
    {
      label: 'AI and ML',
      items: [
        'TensorFlow',
        'scikit-learn',
        'NLP',
        'RAG',
        'Reinforcement learning',
        'AI-driven automations',
        'Gymnasium',
        'Stable-Baselines3',
        'Ray/RLlib',
      ],
    },
    {
      label: 'Stack',
      items: [
        'Streamlit',
        'OpenCV',
        'YOLOv8',
        'FastAPI',
        'Pydantic',
        'PyTorch',
        'NumPy',
        'pandas',
        'SciPy',
        'Plotly',
      ],
    },
    { label: 'Databases', items: ['MongoDB', 'MySQL', 'PostgreSQL', 'SQLite'] },
    { label: 'Infrastructure', items: ['AWS', 'Docker', 'Git', 'Kubernetes'] },
    { label: 'Front end', items: ['React', 'TypeScript', 'Vite'] },
  ],
} as const;

export const contact = {
  email: { label: 'bhargavankith@gmail.com', href: 'mailto:bhargavankith@gmail.com' },
  phone: { label: '+91 9480000019', href: 'tel:+919480000019' },
  resume: {
    label: 'Resume (PDF)',
    href: resumeHref,
    filename: 'Ankith_Krishna_Bhargav_Resume.pdf',
  },
  linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ankithkrishnabhargav/' },
  github: { label: 'GitHub', href: 'https://github.com/AnkithKrishnaBhargav' },
} as const;
