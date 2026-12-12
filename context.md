# Portfolio context — Ankith Krishna Bhargav

Source of truth for future agents. Facts below come from his resume, public GitHub repositories, and this planning conversation. Do not invent metrics, paper URLs, employers, or project claims that are not written here. If a detail is missing, leave it out or mark it unknown. Do not refetch LinkedIn. Refetch GitHub or the resume only when a fact you need is listed under Unknowns.

Written 29 September 2026. Brought in line with the built site on 1 October 2026, including the evening pass of 30 September (curiosity band, archive title, record copy, paper preview), the later pass (header lockup, intro status line and subtitle, link chips, portrait gap, cursor tilt), and the afternoon pass the same day (shared tilt on each Experience column and on the curiosity flow nodes, and the landscape case hairlines). Brought in line again on 2 October 2026 (updated resume PDF, portrait header, portrait curiosity order, portrait photo crop, hero key “B.E - AIML”).

## How to use this file

- Treat this file as the person's record and as the description of the site that already exists.
- Read **Current build** before changing anything. Do not rebuild finished behavior, and do not restore an earlier version because an old phase-log entry still describes it.
- The phase log is history. When it conflicts with Current build or with a later log entry, the later instruction wins.
- He is a final-year engineering student. He wants the site to be distinct and unusually strong, not a standard hero / skills / project-card template.
- His GitHub avatar is a space wallpaper. The portrait on the site is `assets/ankith-portrait.jpg`.

## Late December 2026 update (12 December 2026, second pass) — wins over everything below, including the first December update

Two changes: the curiosity band's flow becomes a ring, and the Markets case copy is rewritten from the Liquidity Lab repository. Nothing else on the page changes.

### A. Curiosity band: ring flow

Scope: only the flow diagram inside `CuriosityHero` (`CuriosityFlow`, `FlowNode`, `FlowConnector`). The copy column (`.curiosity__copy`: eyebrow, headline, paragraph, three cards, closing line, “Explore My Projects →” to `#markets`), the background gradient, the Caveat font, the landscape 55% flow / 45% copy split and the portrait copy-first order (`order: -1`) all stay as they are.

Remove: the scattered absolute node slots (n1–n5 percentages, flow height 800px in portrait), all hand-drawn connector curves (`flow-paths--wide`, `flow-paths--narrow`), the long return arcs (`flow-return--wide`, `flow-return--narrow`), and the measuring logic in `FlowConnector`. The rules for those under Current build are superseded.

Step data in `steps` (title is one word now; notes stay handwritten):

| n | title | note |
|---|---|---|
| 01 | Research | there has to be a better way... |
| 02 | Prototype | let me try it myself |
| 03 | Break it | okay... why did that happen? |
| 04 | Understand | what did I miss? |
| 05 | Ship it | now make it useful |

Keep each step’s existing icon if it fits the pill; numbers show as “01”–“05” in the cyan `#39E6C0`.

**Landscape (desktop):** one SVG/positioned layout, square-ish (about 680 × 450 at the band’s flow width, scaling with it).
- A single thin circle (stroke 1.5px, the existing cyan-to-purple gradient `#39e6c0 → #a66cff`, about 55% opacity) is the only connector.
- Centre of the circle: a Caveat line “a random question”, then “What if...?” large (about 34px, weight 500, white), then a smaller Caveat line “every project starts here”. The centre is not a pill and has no border.
- Five step pills sit on the circle, evenly spaced at 72°, starting at the top and going clockwise: 01 top, 02 right, 03 bottom-right, 04 bottom-left, 05 left. Each pill: dark fill, 1px teal border, 12px radius, number then title on one line.
- Five small chevrons sit on the circle halfway between neighbouring pills, pointing clockwise, so the direction and the loop are clear without a return arc.
- Each note sits outside the circle next to its pill (01 to the right of the top pill, 02 to the right, 03 below right, 04 below left, 05 to the left), never overlapping a pill, the circle, or another note. Caveat, about 17px, muted teal `#8fb8b0`.
- Tilt: each step pill keeps the shared `Tilt` (class `tilt-card`) as before; the centre “What if...?” no longer tilts because it is no longer a node.

**Portrait (phone):** no ring. A vertical list:
- Caveat “a random question”, then “What if...?” at about 26px.
- Five rows, each: a 26px numbered circle (cyan border; row 05 purple border) on the left, then the title (14px, weight 500) with its note in Caveat underneath. A 1px cyan-to-purple line runs down between the circles.
- Under the last row, a Caveat line “↺ ...and back to the next question”.
- Fits from 320px wide with no overflow and no overlapping text.

Reduced motion: no change needed (the ring is static). The section still starts 56px below the hero keys in portrait.

### B. Markets case copy (from the Liquidity Lab repository)

Source of truth: the Liquidity Lab repo he shared on 12 December 2026, and in particular its own claims audit (`FRONTEND_PLAN.md`, section “Claims to visualise”). Only claims that audit marks as supported are used.

Keep exactly as now: the short heading “As the book thins”, the anchor id `markets`, the figure (do not change the drawing, its playback, or its caption), the Shocks chips (`sell_shock`, `liquidity_freeze`, `volatility_spike`, `market_panic`), the plain “Ongoing” status text, and the chips GitHub `Liquidity_Simulation`, “IJASI paper” and “DOI”. Do not add “Team project”, “Flagship”, or a Live demo chip. A Live demo chip will be added later, when the web app is on Vercel.

Change:
- Kicker and nav label (`short`): kicker “01 · Liquidity” and nav label “Liquidity” (keep anchor id `markets` unchanged).
- Paper title line (the larger line under the kicker, `subtitle`): “Liquidity Lab: how electronic markets break”.
- About: “A research platform for studying how liquidity disappears from electronic markets. A C++20 limit order book sits at the core, with a Python research layer and an interactive web app on top.”
- Happening: “Market makers and momentum, liquidity, noise and institutional traders share a price-time-priority book with a PPO-trained market maker. The market is hit with sell-offs, liquidity freezes, volatility spikes and panics. Every run is seeded and replayable, and the web app checks each figure against its raw data.”
- Gained, three lines:
  1. “Scales to 100,000 agents: 515,213 orders matched in 3.8 s (about 134k orders/s) in 619 MB.”
  2. “Across 25 runs per regime, freezes crashed the market 44% of the time and panics 64%; plain sell-offs never did.”
  3. “Under a sell shock, one market maker crashed in 20 of 20 runs; with two or more, 0 of 20.”
- Stack chips, in this order: C++20, CMake, Python, PyTorch, Gymnasium, NumPy, FastAPI, Pydantic, React, TypeScript, D3, Vite. Remove Streamlit, Stable-Baselines3, Ray/RLlib, Plotly, pandas, SciPy and SQLite from this case.

Never put these on the site (the repo’s own audit says the data does not support them): a “phantom recovery” of 28–185 ticks, an “N ≥ 5 market makers” threshold, “quote withdrawal alone causes the crash”, 1,000,000 agents, ~6M order operations per second, CUDA or GPU speedups (the GPU runs were CPU tensor emulation), and multi-machine distributed runs (tests used loopback only). Also remove “CUDA-accelerated batch inference” from section 4 of Flagship work below if it is shown anywhere on the page.

Skills: if “Gymnasium, Stable-Baselines3, Ray/RLlib” or “Streamlit, Plotly, SQLite” appear in the Skills chips only because of this project, leave them for now; the Skills block is not part of this pass.

### C. Checks

At 320, 390, 1100 and 1440 wide: the ring has no overlapping notes, pills or chevrons and scales with the column; the phone list has no overflow; the curiosity copy column is unchanged; the Markets table shows the new rows and stack; the figure is unchanged; `npm run build` passes. Add a dated phase-log entry at the bottom of this file.

## December 2026 update (12 December 2026) — wins over everything below

This pass changes the hero, the section order, and adds a Publications section. Where any line further down (Current build, Design direction, phase log) disagrees with this section, this section wins. Bullets below that are superseded are marked “Superseded 12 Dec 2026”.

### 1. Section order

Hero → Curiosity band → Experience → Publications → Markets → Solar → Carbon → Evacuation → Archive → Record → Contact.

- `chapters` in `src/content.ts` is reordered to: `experience`, `publications`, `markets`, `solar`, `carbon`, `evacuation`, `archive`, `record`, `contact`. The landscape nav follows this array.
- `CuriosityHero` stays rendered first in `Chapters`, directly under the hero. Its portrait spacing (`margin-top: 56px` below the keys) is unchanged.
- The band's “Explore My Projects →” link now points to `#markets` (the first case), not `#carbon`. It deliberately skips Experience and Publications.
- Case kickers are renumbered to the new order: “01 · Markets”, “02 · Solar”, “03 · Carbon”, “04 · Evacuation”. Short headings and titles stay with their case.
- The landscape hairline above each case stays. The hairline that was “above Carbon after the curiosity band” now sits above Experience; the first case (Markets) keeps its own hairline like the others.
- Markets is the flagship. Its content, figure and framing will be reworked in a separate pass. Until then, only move it and renumber it; do not rewrite its copy here.

### 2. Hero (replaces the Who am I? / What I do? sequence)

Remove the five-phase timer sequence in `useIntroPhase` and the `intro.who` / `intro.what` paragraphs from the hero. Keep: the open-to-work line with the green dot, the name (weight 560), the single-line caps subtitle, the portrait and its framing, and the three keys. Do not add a resume button, KPI chips, project names, or MathCo to the hero.

Order under the subtitle:

1. Headline, two lines: “I build AI for when things” then a rotating phrase on the second line, in `--violet` (`#714cb6`). Phrases, in order: “get unpredictable.”, “stop being fair.”, “start to break.”, “need to scale.” Each holds about 2.3s, cross-fades over about 350ms. Phrases are plain text, not links. Reserve the line’s height so the layout never jumps. `prefers-reduced-motion`: show “get unpredictable.” and do not rotate. Screen readers get the first phrase only (`aria-live="off"`; hide the rotating copies with `aria-hidden`).
2. One line, ink: “Final-year B.E. AIML undergraduate at BMSCE.”
3. One paragraph, stone: “I’m drawn to problems where the textbook answer stops working: when the data turns noisy, conditions shift mid-run, or “fair” and “efficient” pull in opposite directions. I work across machine learning, NLP and generative AI, and I take ideas past the notebook, through data, models and evaluation, into systems that hold up when someone actually uses them.”
4. Publications card, the only call to action in the hero: a white rounded card (`var(--card)`, 1px `var(--hair)`, 14–16px radius) with a lilac-tint books icon tile, title “When an idea holds up, I write it up.”, sub-line “Two papers published in 2026, at IEEE and IJASI”, and “Read the papers →” in violet. The whole card is one link to `#publications` and smooth-scrolls. Hover: border goes `--lilac`. It does not tilt.
5. Keys, unchanged except the CGPA: `9.36` / CGPA, `Bangalore` / Location, `B.E - AIML` / BMSCE.

No “Lately I’ve been asking” questions in the hero. The copy above is inspired by the projects but must not name them.

### 3. Publications section (new, `#publications`)

- New `ChapterId` `'publications'`, kicker and nav label “Publications”, title “Research, written up.”
- Layout: the Record ledger style, not cards. Each row: left column venue and year (small, tracked, uppercase, short lilac rule); right column a status badge, the title at ledger-name size, the authors with Ankith in ink weight 500 and the rest in stone, one stone line of context, then `.ch__chip` pills.
- Badges: “Published” (soft green tint) and “Draft” (neutral). Rows do not tilt.
- Entries, in this order:
  1. **Published · IEEE ICSIT 2026.** “Solar Power Output Prediction Using PSO-Optimized LSTM with CUDA-Accelerated Training”. 2026 International Conference on Sustainability, Innovation & Technology (ICSIT), Nagpur, 26–27 September 2026. Authors in order: Abhijna S P, Ankith Krishna Bhargav, Abhay K R Gowda, Amogh K S. DOI `10.1109/ICSIT70359.2026.11765336`. Chips: “IEEE Xplore” → https://ieeexplore.ieee.org/document/11765336 (new tab), “Read paper” → existing Drive preview dialog with the solar Drive file, “Code” → SolarOutput_LSTM_CUDA, “Related project ↓” → `#solar`.
  2. **Published · IJASI 2026.** “A Review of Scalable Agent-Based Simulation Frameworks for Liquidity Collapse in Limit Order Book Markets”. International Journal of Advanced Scientific Innovation, Vol. 8, Issue 11, November 2026, ISSN 2582-8436. Authors in order: Dhruva G. Shankar, Ankith Krishna Bhargav. DOI `10.5281/zenodo.24300586`. Chips: “IJASI” → https://www.ijasi.org/index.php/ijasi/article/view/188 (new tab), “DOI” → https://doi.org/10.5281/zenodo.24300586, “Read paper” → Drive preview with the liquidity Drive file, “Code” → Liquidity_Simulation, “Related project ↓” → `#markets`.
  3. **Draft · Manuscript 2026.** “Fair allocation of carbon credits under emissions heterogeneity”. Author line: Ankith Krishna Bhargav (add co-authors only if he supplies them). Chips: “Read draft” → Drive preview with the carbon Drive file, “Code” → Carbon_Credits_allocation, “Related project ↓” → `#carbon`.
- Do not invent citation counts, page numbers beyond what is here, or abstracts.

### 4. Case chips after publication

- Solar: replace “Draft paper” with “IEEE paper” (same pill; opens the Drive preview as before) and add an “IEEE Xplore” pill to the published page.
- Markets: replace “Draft paper” with “IJASI paper” (opens the Drive preview) and add a “DOI” pill.
- Carbon keeps “Draft paper”. Evacuation still has no paper.

### 5. Record and facts

- CGPA is 9.36 everywhere it is shown (resume says 9.355; he asked to round up).
- XII entry: keep “JEE Mains 96.41 percentile” on its own line, and add a new line under it: “KCET rank 2204”.
- The resume asset is replaced by the December 2026 file (`Ankith_MainResume.pdf`, uploaded 12 Dec 2026); download filename stays `Ankith_Krishna_Bhargav_Resume.pdf`. Strip the hidden keyword column from the resume before shipping it, if he agrees.
- Do not add the HiDevs internship. He chose to leave it off.
- Experience stays MathCo only.

### 6. Landscape and portrait

Everything in this update ships in both trees (`Landscape` and `Portrait`, switched at `min-width: 1100px`). Do not merge them into one responsive layout.

- Landscape hero: portrait photo on one side, text on the other, as now. The keys keep their current card over the photo. The publications card sits in the text column under the paragraph, at most about 520px wide.
- Portrait hero, top to bottom: photo (framing unchanged), open-to-work line, name, caps subtitle, headline, BMSCE line, paragraph, publications card at full column width, keys. Headline about 26px on the phone; the rotating phrase always sits on its own second line and the line reserves the height of the longest phrase (“get unpredictable.”) so nothing below moves. Down to 320px wide nothing wraps onto a third line and nothing overflows. If the card’s “Read the papers →” does not fit beside the text, it drops under the sub-line instead of squeezing.
- Portrait curiosity band: unchanged, still 56px below the keys, copy first then flow.
- Publications in landscape: two-column ledger rows (venue left, content right). In portrait: one column per row, venue and year line first, then badge, title, authors, context line, chips wrapping onto several lines.
- Portrait header stays the two-item bar (name lockup and GET IN TOUCH). Do not add a section nav to it; on the phone, Publications is reached by scrolling or by the hero card.
- Experience, Markets and the other cases keep their existing portrait layouts; only their position and kicker numbers change.

### 7. Checks

Both layouts at 390, 1100 and 1440 wide, plus reduced motion: nav order and active-section highlight, anchors `#experience`, `#publications`, `#markets`; the rotating line never wraps the hero or shifts layout; the publications card scrolls correctly; Drive preview opens from the new chips; no horizontal overflow; `npm run build` passes.

## Current build

The site is a Vite, React, and TypeScript app in this folder. `src/content.ts` is the only content module. `Landscape` and `Portrait` are separate trees, switched at `min-width: 1100px`. Do not collapse them into one responsive layout.

Already done. Do not redo these:

- Superseded 12 Dec 2026 (hero section above replaces the sequence; keep the header, open line, name, subtitle, portrait and keys). Introduction, in `src/Intro.tsx`. The name is always visible and is not part of the sequence. Above the name, for the whole sequence, is `intro.open`: “Open to AI/ML roles & research”, with a green dot (`#2fbe6a`). That line is uppercase and tracked. It is not a location. Under the name, one line, is `intro.title`: “Artificial Intelligence & Machine Learning Engineer”. CSS forces that subtitle to a single line of small caps (`white-space: nowrap`, `text-transform: uppercase`). Do not wrap it, and do not add an italic quote under it. The hero name is weight 560. Other `.display` lines stay at 460. On each fresh load, below that subtitle, it plays “Who am I?” (until 2s), then the short who paragraph (until 5.2s), then “What I do?” (until 7.6s), then the rest of the introduction starting with “My work spans…” (until 12.8s). The who paragraph stays out while that rest is read, then joins back above it once the sequence finishes. After that, only the complete introduction, the portrait, and three small keys remain: 9.31 / CGPA, Bangalore / Location, and B.E - AIML / BMSCE. The third value is exactly `B.E - AIML`, with spaces around the hyphen, in `keys` in `src/content.ts`. Do not change it back to “BE in AIML”, “B.E. AIML”, or “BMS College”. The project result figures (8.3×, 47%, 85–90%) are not on the hero. A refresh plays it again. Resizing does not. `prefers-reduced-motion` shows the finished introduction immediately. The hero is not a tall scroll.
- Header and rail lockup. `person.mark` is “AIML Engineer”. `person.role` is unused; do not put that long student sentence in the header. Landscape sticky header (`.hdr__name`) is the name, an em dash, then the mark: uppercase, tracked, name heavier (weight 640), role lighter and stone. The name does not shrink (`flex: none`). It links to `#top`. The section links stay on the right. Do not add “GET IN TOUCH” to this header, and do not restyle it to match the phone. CSS uppercases the mark, so the source string stays “AIML Engineer”. The portrait header is a different bar. It is not a progress rail. Do not restore `.rail__bars`, the eight segments, the “NN / 08” count, `.rail__section`, or a visible section name. Portrait only, `.rail` stays a fixed 40px bar (`--rail: 40px`) with two items on one line, inside the existing 560px column and horizontal padding. Left: the whole `ANKITH KRISHNA BHARGAV — AIML ENGINEER` lockup is one link (`.rail__identity`, `href="#top"`) and smooth-scrolls to `<main id="top">`. Right: `GET IN TOUCH` (`.rail__touch`, `href="#contact"`) smooth-scrolls to the existing Contact section. Do not swap those sides. The arrow `↗` alone uses the curiosity gradient (`linear-gradient(135deg, #39e6c0 10%, #a66cff 90%)`, `background-clip: text`). The words GET IN TOUCH stay ink. Neither link is underlined. Both use `cursor: pointer` and a hover opacity of 0.72. Type scales with the bar’s inline size so the two items stay on one line from 320px up. Do not bring the section nav back to make them fit.
- Superseded 12 Dec 2026 for order and kicker numbers (now markets, solar, carbon, evacuation). Four cases, in order: carbon, solar, evacuation, markets. In landscape, each case row (`.case__layout`) has the same hairline as the other chapters: `border-top: 1px solid var(--hair)` and `padding-top: 24px`, matching `.landscape .ch__in`. That line is the break between Carbon, Solar, Evacuation, and Markets, and above Carbon after the curiosity band. Do not remove it. There is no section heading above carbon. The curiosity band sits between the introduction and carbon; do not move it back to after Markets, and do not put a portrait in it. Each case heading is the short line, at the earlier display size (about 40px on the desk, the shared portrait title size on the phone). Do not enlarge those short lines. They are: carbon “At the limit”, solar “A forecast that travels”, evacuation “A route still open”, markets “As the book thins”. Under each heading sits the kicker (“01 · Carbon”, “02 · Solar”, “03 · Evacuation”, “04 · Markets”), then the former paper title in a larger line (about 32px on the desk, 24px on the phone): “Fair allocation of carbon credits under emissions heterogeneity”, “Solar power output prediction using PSO-optimised LSTM with CUDA-accelerated training”, “Disaster evacuation optimisation agent”, “Liquidity collapse in electronic markets”. Do not swap those two lines back. Each case is the figure plus a table of About, Happening, Gained, and the tech stack as chips. Do not restore the three long beats. The figure plays for about 3.2 seconds when the case scrolls into view, and again from the start on `pointerenter`. Reduced motion shows the end frame. There is no 300vh pinned track. Markets does not have extra space under it for a band. Sketch SVGs are `overflow: hidden`.
- Superseded 12 Dec 2026 for solar and markets chip labels and for the “no publications section” rule. Carbon, solar, and liquidity each use the words “Draft paper”, as the chip described below, to open a preview about 82vw wide and 85vh tall. The Google Drive preview fills that sheet and can be scrolled there. Close, Escape, or the dimmed page dismisses it. Do not put back a click-through that opens the Drive file in a new tab. There is no separate Paper link and no publications section. Evacuation has no paper.
- Solar links to https://github.com/AnkithKrishnaBhargav/SolarOutput_LSTM_CUDA
- Contact, on both layouts: phone, email as the wine button, resume PDF, LinkedIn, GitHub, and Bengaluru. The resume file is `assets/Ankith_Krishna_Bhargav_Resume.pdf`. On 2 October 2026 it was replaced with `c:\Users\bharg\OneDrive\New\OneDrive\Documents\Ankith_MainResume.pdf`: 381,247 bytes, SHA-256 `8880E8F6F7553DA5EBC942A179A21ACC04DA2A7AA314453DBFB2534F29EF3526`. The download filename stays `Ankith_Krishna_Bhargav_Resume.pdf`. Do not restore the September file (312,952 bytes). If he updates `Ankith_MainResume.pdf` again, copy those bytes over the asset.
- The dark band is `CuriosityHero` in `src/CuriosityHero.tsx`, rendered first inside `Chapters`, so it sits between the introduction and Carbon. It is not an empty `#0c4243` block after Markets. Do not move it, do not put `assets/ankith-portrait.jpg` in it, and do not replace its copy with the four project limits. Desktop is about 55% flow and 45% copy: the flow stays on the left and the copy on the right. Do not reorder the landscape band. Portrait only, the written block comes first and the flow diagram follows. That block is `.curiosity__copy` (eyebrow “Curiosity → Projects”, the headline, the paragraph, the three cards, the closing line, and “Explore My Projects →”), pulled above the flow with `.portrait .curiosity__copy { order: -1 }`. Do not put the flow back above the copy on the phone. Left on the desk, and the flow itself: “What if...?” then Research & Explore, Build a prototype, Break it (usually does), Understand & Improve, Ship it, with Caveat handwritten notes and thin cyan-to-purple SVG curves, including a return curve back toward the question. Right: eyebrow “Curiosity → Projects”, headline “I have a problem with curiosity.” (curiosity in `#39E6C0`), the rabbit-hole paragraph, exactly three cards (Can this be made simpler? / Why does this behave this way? / What happens if I push it further?), then “I like the part where “I wonder if...” becomes “I built it.”” with the first quote in `#A66CFF` and the second in `#39E6C0`, then a small outlined link “Explore My Projects →” to `#carbon`. The three cards have no trailing arrow. Do not put the arrow back; they are not links. They keep `min-height: 148px`. Background is a subdued gradient in the `#003634` / `#003B39` / `#003F3C` family, not a flat fill. Handwriting is `@fontsource/caveat`, imported from `src/main.tsx`. The band is `overflow: hidden`. Portrait-only, it starts 56px below the hero keys (`.pt > section.curiosity { margin-top: 56px }`). Landscape spacing is unchanged. Portrait handwritten notes sit above the step cards (`left: 18px`, `top: -50px`, `width: 108px`, 16px type) so they are not clipped and do not cover the numbered steps or “What if...?”. Portrait connector curves are measured from the nodes in `FlowConnector` (`.flow-paths--narrow` and `.flow-return--narrow`). Landscape keeps the static wide paths. CSS hides the wide paths in portrait and the narrow paths in landscape. Do not swap those. The portrait n3-to-n4 curve bulges to the right of the note. Portrait flow slots: n1 44%/20%, n2 50%/37%, n3 26%/54%, n4 14%/70%, n5 32%/86%, flow height 800px. Contact and the footer sit on `#421d24`.
- Link chips. “Draft paper” is a pill (`.ch__chip`) with a document icon and still opens the on-page Drive preview. It is not an underline, and it does not open a new tab. Every project GitHub link, and the archive profile link `github.com/AnkithKrishnaBhargav`, is the same pill with the stroke GitHub mark. “Ongoing” and “GitHub project” stay plain text. The two described archive cards have a line icon (overlapping circles for Multi-Agent-Data-Transformer, a globe for Real-Time-Multilingual-Query-Handler), a title arrow, and the stack as chips. “Also public” and “Coursework” are icon chips, not underlined names. Do not describe those named or coursework repos beyond the name and link.
- Cursor tilt, in `src/tilt.ts`. There is one implementation: `useCardTilt` and the `Tilt` component. `Rise` in `src/scroll.ts` calls that same hook when `tilt > 0`. Do not add a second hook, a second mouse-position formula, inline `element.style.transform`, or a requestAnimationFrame loop. The `tilt` prop is only a switch (`tilt > 0`). It is not degrees and it is not depth. `Tilt` accepts `max` and `depth` so older call sites still typecheck; both are unused. Do not read an angle out of them. `gain` defaults to 1. Do not pass another gain unless asked. The math on every tilted element is `rotateY = (x - 0.5) * 5` and `rotateX = (0.5 - y) * 5`, so the edge is ±2.5°. `x` and `y` are the pointer position inside that element’s own `getBoundingClientRect`, from 0 to 1. Movement writes `--rotate-x`, `--rotate-y`, `--mouse-x`, and `--mouse-y` on the same element that has the ref, the class `tilt-card`, `onMouseMove`, and `onMouseLeave`. It does not call setState. CSS applies `perspective(1000px) rotateX(var(--rotate-x)) rotateY(var(--rotate-y))` with `transition: transform 120ms cubic-bezier(0.22, 1, 0.36, 1)`. There is no scale and no `translateZ`. Leave sets the angles to `0deg` and the glare point to `50%`. A soft white glare is `.tilt-card::after` (`rgb(255 255 255 / 8%)`, `pointer-events: none`, opacity 1 only on `:hover`). The class is `tilt-card`, not `tilt`. A tilted `.reveal` is `.reveal.tilt-card`: one transform holds both the scroll lift `translate3d(0, calc((1 - var(--t, 1)) * 20px), 0)` and the tilt. Do not put a second `transform` on that element. `prefers-reduced-motion` sets `.tilt-card` and `.reveal.tilt-card` to `transform: none`. There is no `(hover: none)` or `(pointer: coarse)` rule that turns tilt off. Do not add one; it hides the effect on a touch-primary machine that still has a mouse. What tilts: the three hero keys (`Tilt`, class `key`); landscape plates, figure and fact table together (`Tilt`, class `card plate`); portrait plates, the figure only, with the fact table outside; the three curiosity cards (`Tilt`); every curiosity flow node, including “What if...?” (`Tilt` is the `.flow-node` itself, not a wrapper); the two described archive cards (`Rise` with `tilt={4}`); and each Experience column (`Rise as="li"` class `point` with `tilt={1}`). The outer `ul.points` does not tilt. Nothing else tilts: not the nav, the rail, buttons, the portrait, contact, the curiosity “Explore My Projects” link, or the record. On the desk, `.landscape .points` is `overflow: visible` so the parent does not clip those columns. Each `.landscape .point` has `background: var(--card)`, and the first and last columns keep the outer 16px radius, so at rest the block is still one white rounded panel. Do not move the tilt back onto `ul.points`, and do not remove that overflow or background or the columns will look flat again. Portrait `.points` stays `overflow: hidden` from the base rule. Do not wrap a card in an extra tilting box, and do not put tilt on `display: contents`.
- The internship block anchor id is `experience` (`#experience`). Its kicker and nav label are “Experience”. Do not use `practice` for this section. The title stays “Trainee AI Analyst Intern, MathCo (The Math Company)”, meta “June 2026 – September 2026”. Under that, Pipelines, Retrieval, and Evaluation are one white panel: three columns on the desk, stacked on the phone, each with a large number, a lilac rule, and the paragraph. Each column tilts on its own, as described under cursor tilt. Do not turn the panel back into three separate cards, a plain hairline list, or one tilt on the whole `ul.points`.
- Skills heading is “Skills”. Do not put back “as listed on his resume”. Groups are labeled rows of chips: Programming; AI and ML (plus Gymnasium, Stable-Baselines3, Ray/RLlib); Stack (plus NumPy, pandas, SciPy, Plotly); Databases (plus SQLite); Infrastructure; Front end (React, TypeScript, Vite — this site). The resume list further down is the source list. The page is that list plus the limit-order-book tools and this site’s front end. Do not trim the page back to the resume-only sentence. The introduction is first person.
- Record heading is “Education, and beyond”. Do not restore “Education, and alongside the degree”. The ledger is still a hairline list, not cards: section labels are small, tracked, uppercase, with a short lilac rule; names are larger; dates and schools stay quiet; the Education detail lines are ink rather than stone. Education heading “B.E. in Artificial Intelligence and Machine Learning”; XII heading “XII, Pre-University College”. The first XII detail line is “Karnataka PUC · 93.5% overall · 95% PCMC” (no “in” before PCMC). “JEE Mains 96.41 percentile” stays on its own line. Do not fold JEE back into the first line. The second group is titled “Beyond the classroom”, not “Alongside the degree”. Cricket is dated “2025-present”, titled “Captain, BMS College Cricket team” (Cricket capitalised), detail “Led match strategy, squad coordination, and on-field decision-making.” Do not restore “Since third year” or “Match strategy and squad coordination.”

Node is not on the system PATH. A portable Node 24 LTS is under `%LOCALAPPDATA%\node-portable`. Start the app with `& "$env:LOCALAPPDATA\node-portable\node-v24.21.0-win-x64\node.exe" .\node_modules\vite\bin\vite.js --host 127.0.0.1 --port 5173`. If 5173 or 5174 is already taken, Vite prints the next port and uses that. On the afternoon of 1 October 2026 the server that had this tree was `http://127.0.0.1:5175/`. Do not assume `http://127.0.0.1:5174/` is this app. Vite `base` is `./`. Hosting and domain are still unknown.

## Identity

- Full name: Ankith Krishna Bhargav
- Header mark: AIML Engineer (`person.mark`). The page shows it uppercase next to the name. `person.role` is unused.
- Location: Bengaluru, India
- Phone: +91 9480000019
- Email: bhargavankith@gmail.com
- GitHub: https://github.com/AnkithKrishnaBhargav (login `AnkithKrishnaBhargav`, user id 194796051)
- LinkedIn: https://www.linkedin.com/in/ankithkrishnabhargav/
- Resume file on disk: `c:\Users\bharg\OneDrive\New\OneDrive\Documents\Ankith_MainResume.pdf`
- LinkedIn page content: not read. Do not add biography, headlines, or experience from LinkedIn unless he supplies them.

## Intent

- The site is a personal portfolio.
- Audience: someone who wants to know him and his work (hiring, collaboration, or a careful reader — he did not narrow this further).
- He asked for something different from typical portfolios, and more impressive.
- Show the real body of work. Coursework repos are not the center.

## Education

- B.E. in Artificial Intelligence and Machine Learning, BMS College of Engineering, Bengaluru. Expected 2027. CGPA 9.36 / 10 (resume 9.355, rounded up; was 9.31 before December 2026).
- XII, Pre-University College, The Learning Centre, Mangalore. Karnataka PUC. 93.5% overall. 95% PCMC (the page does not say “in PCMC”). JEE Mains 96.41 percentile is its own line under that entry. 2023. The heading on the page is “XII, Pre-University College”.

## Experience

Trainee AI Analyst Intern, MathCo (The Math Company). June 2026 – September 2026.

- Built LLM and NLP pipelines for semantic clustering, entity extraction, text classification, and retrieval-augmented generation.
- Retrieval used embeddings and LLM inference. Work included text preprocessing, embedding generation, semantic similarity, and retrieval workflows, plus experiments with models and prompting.
- Evaluated pipelines with accuracy and precision, did error analysis, and refined models and retrieval from those results.

Write the dates. Do not call the internship "current" unless he says it is still running. As of 29 September 2026 the resume window is ending or just ended.

## Skills, as stated on the resume

- Programming: C, C++, Python, CUDA
- AI and ML: TensorFlow, scikit-learn, NLP, RAG, reinforcement learning, AI-driven automations
- Technical stack: Streamlit, OpenCV, YOLOv8, FastAPI, Pydantic, PyTorch
- Databases: MongoDB, MySQL, PostgreSQL
- Infrastructure: AWS, Docker, Git, Kubernetes

YOLOv8 is listed as a skill. None of the flagship write-ups below use it. Do not invent a computer-vision project to justify the skill.

## Flagship work

These four are the spine of the portfolio. Order them as listed.

### 1. Fair allocation of carbon credits under emissions heterogeneity

- Role of the work: an allocation lab for a scarce carbon-credit cap. It is allocation design, not a trading venue, order book, or carbon-market registry.
- Data: SEBI BRSR extract, Scope 1 and Scope 2 emissions for roughly 1,200 listed Indian firms. Pipeline extracts and preprocesses XML/XBRL. The dataset file in the repo is `api/assets/dataset.csv` with columns company name, Scope 1, Scope 2, and total emissions. Unparseable values become zero. Physically impossible rows are held out and reported (the README names SIS Limited and AMRUTANJAN HEALTH CARE LIMITED as held-out outliers).
- Model: Nash social welfare. For each firm, operational need is Scope 2 and responsibility is Scope 1 + Scope 2, both min-max scaled. Weight `w_i = alpha * need + (1 - alpha) * responsibility`. Objective maximises the weighted log of the allocation, subject to a total cap and a box constraint (fairness floor `beta * demand` through demand ceiling).
- Benchmarks he implemented: utilitarian, egalitarian (max-min, then leximin water-fill), and proportional (split the cap by Scope 2 share; the grandfathering-style baseline). Fairness is Jain's index on the issued credit vector.
- Result that is safe to state: on the full extract, tests assert `Jain(utilitarian) < Jain(NSW) < Jain(egalitarian)`. Do not invent the numeric Jain scores. The resume also describes comparative fairness analysis with Jain's index against utilitarian and egalitarian methods, and market-cap constraints.
- Engineering: closed-form solvers (NSW by bisection on the multiplier, egalitarian water-fill, utilitarian floors then fill by descending responsibility), checked against CVXPY reference models. CVXPY is dev-only; runtime allocation does not import it. FastAPI service, static dashboard, pytest suite. Defaults in the API and dashboard: alpha 0.6, beta 0.1, suggested cap 25% of aggregate Scope 2 demand.
- Stack to mention: Python, FastAPI, pandas, NumPy, Pydantic. Resume also lists CVXPY.
- Status: draft paper. File name on Drive: `CCA_paper`.
- Paper: https://drive.google.com/file/d/1kmshpYIib6k7k-mBQUZ8Dxhrh8TwCBZe/view?usp=drive_link
- Canonical repository: https://github.com/AnkithKrishnaBhargav/Carbon_Credits_allocation
- Earlier related repo: https://github.com/AnkithKrishnaBhargav/MPW (README is also an NSW carbon allocation app). Do not present MPW as a second project. Point the portfolio at `Carbon_Credits_allocation`.

### 2. Solar power output prediction using PSO-optimised LSTM with CUDA-accelerated training

- What he built: a hardware-aware solar forecasting framework. LSTM networks, particle swarm optimisation, CUDA-accelerated training.
- Fitness: a multi-objective function over prediction error, cross-dataset generalisation, and computational efficiency. Hyperparameters and model choice are hardware-aware.
- Data: PVDAQ and real-world photovoltaic datasets.
- Results that are safe to state, in his words: 8.3× GPU training speedup, 47% lower PSO fitness, and improved forecasting accuracy. Do not name a CPU baseline, a dataset size, or an error metric (MAE, RMSE) he did not publish in the resume.
- Stack: Python, PyTorch, CUDA, PSO.
- Status: draft paper. File name on Drive: `Solar_op_paper.pdf`.
- Paper: https://drive.google.com/file/d/1yAqXACZc46imeZiM6Bzgz5QiZVSLTsTA/view?usp=drive_link
- Repository: https://github.com/AnkithKrishnaBhargav/SolarOutput_LSTM_CUDA
- Repository description, from GitHub: LSTM solar output forecasting with a baseline and PSO hyperparameter search, including CUDA notebooks. Do not name what the baseline is, or add an error metric, unless a later pass reads the README and finds it stated.

### 3. Disaster evacuation optimisation agent

- Problem, in his framing: static evacuation routes fail when hazards spread and congestion shifts. The agent learns a route to a safe zone in a dynamic emergency.
- Environment: grid simulation with hazard propagation, congestion modelling, and safe-zone navigation. Pygame renderer.
- Learning: Q-learning, Bellman updates, epsilon-greedy exploration.
- State: agent x, agent y, nearest hazard x, nearest hazard y, congestion level.
- Actions: up, down, left, right, wait.
- Reward, from the README: step penalty −1, hazard collision −50, congestion penalty −0.5 × density, safe zone +100.
- MLOps: YAML configs, experiment registry CSV, policy checkpoints under `policies/`, `run_experiment.sh`, logs and outputs. Resume wording: configuration-driven experimentation, experiment logging, automated execution pipelines, and policy versioning.
- Result that is safe to state: about 85–90% evacuation success across simulated disaster scenarios. The README says the best Q-learning configuration "reliably achieves ~85–90%".
- SDG notes in the README: SDG 11 (sustainable cities) and SDG 13 (climate action). Optional. Do not let this crowd out the technical result.
- Stack: Python, Q-learning, Pygame.
- Status: GitHub project. Resume does not mark a draft paper for this one.
- Repository: https://github.com/AnkithKrishnaBhargav/Disaster_Evacuation_agent
- Entry points: `python train.py --config configs/qlearning_v1.yaml` and `python demo.py --policy policies/best_policy.pkl`.

### 4. Liquidity collapse in electronic markets

- Title on the resume: Scalable multi-agent RL simulation of liquidity crises in electronic financial markets.
- README title: companion implementation for the thesis "Simulating Liquidity Collapse in Limit Order Book Markets Using Multi-Agent Reinforcement Learning". Resume status: ongoing, with a draft paper. File name on Drive: `Review_Paper_LSM.pdf`.
- Paper: https://drive.google.com/file/d/19K4SyiHBeWw9s7q9oDLaBdnwU1767gxz/view?usp=drive_link
- What it is: a limit-order-book simulator. Heterogeneous agents — market makers, momentum, liquidity, noise, institutional, and PPO RL agents — trade on a price-time-priority book.
- Shocks he named: sell-offs, liquidity freezes, volatility spikes, panics (`sell_shock`, `liquidity_freeze`, `volatility_spike`, `market_panic`).
- Training and scale: Stable-Baselines3 for local PPO, Ray / RLlib for distributed scenario sweeps. CUDA-accelerated batch inference with CPU fallback. Streamlit dashboard to configure, run, analyse, and compare. Analytics cover spread, depth, liquidity, and flash-crash risk.
- Stack: Python, PyTorch, Gymnasium, Stable-Baselines3, Ray/RLlib, Streamlit, Plotly, NumPy, pandas, SciPy. SQLite plus CSV/Parquet logs.
- Do not invent performance numbers. None are in the resume or the README sections that were read.
- Repository: https://github.com/AnkithKrishnaBhargav/Liquidity_Simulation
- A long `REPO_STATE.md` exists in that repo. Do not treat it as portfolio copy unless a later pass reads it for a specific missing fact.

### Through-line, safe to use as a framing sentence

The introduction is first person and plays once per page load. On refresh it plays again. After it finishes, only the complete introduction remains.

The name stays in place for the whole sequence. Above it is the open-to-work line. Under it is the single-line caps subtitle. Below that subtitle: “Who am I?” vanishes into the short introduction, that gives way to “What I do?”, and that answer starts with “My work spans…”. The who paragraph returns above that answer only after the sequence finishes. Projects and the internship are one part of that rest, not the frame. Do not restore the older introduction that led with the four project limits and the MathCo dates. Hero keys, once the sequence finishes: 9.31 CGPA, Bangalore, B.E - AIML over BMSCE. The exact strings are `keys` in `src/content.ts`. The third value is `B.E - AIML`. Do not restore “BE in AIML”. Settled copy:

- Who: “I am a final-year B.E. undergraduate in Artificial Intelligence and Machine Learning at BMS College of Engineering, with a strong interest in building practical, end-to-end AI systems.”
- What: work across machine learning, NLP, generative AI, RAG, and data-driven applications; taking systems through data preparation, model development, evaluation, API integration, and deployment; academic projects, hands-on experimentation, and an internship as part of that, with Python, ML libraries, NLP pipelines, embeddings, RAG, FastAPI, Git, and pytest; interest in AI systems that are also practical software; open to connecting with people working on meaningful problems in AI and technology.

The portrait stays with that settled introduction. Reduced motion skips the sequence and shows the name and the settled introduction immediately.

## Smaller things

The archive section title is “Smaller things I’ve built.” The nav label and kicker stay “Archive”. There is no “Fourteen public repositories…” line and no “Other public repositories” or “Other Notable Work” heading. Do not put that count back. On 29 September 2026 the public profile showed fourteen repositories; `SolarOutput_LSTM_CUDA` is featured with the other three cases, not in this list. Do not remove the solar repository link from the solar case.

Visible link text drops a trailing `_HiDevs`. The hrefs still use the real repository names, including `_HiDevs`. Do not rename the GitHub URLs. Icons, stack chips, the profile chip, and the Also public / Coursework chips are specified under Current build. Do not turn those entries back into underlined names.

Featured on the cases: `Carbon_Credits_allocation`, `SolarOutput_LSTM_CUDA`, `Disaster_Evacuation_agent`, `Liquidity_Simulation`.

Worth a short archive entry, because the README is specific:

- Multi-Agent-Data-Transformer — https://github.com/AnkithKrishnaBhargav/Multi-Agent-Data-Transformer
  - Multi-source candidate data transformer. Messy candidate data from several sources becomes one canonical profile per candidate, with provenance and a confidence score on every value. Wrong-but-confident is treated as worse than honestly empty.
  - Sources: ATS JSON, GitHub profile, recruiter notes (free text).
  - Pipeline: detect, extract, normalise, merge, confidence, project, validate.
  - Normalises phones (E.164), dates (YYYY-MM), location (ISO-3166 alpha-2), and skill names.
  - Python, pytest. Sample outputs exist for a fictional candidate named Alex Johnson. That name is sample data, not a client.

- Real-Time-Multilingual-Query-Handler — visible label. Href: https://github.com/AnkithKrishnaBhargav/Real-Time-Multilingual-Query-Handler_HiDevs
  - Lightweight real-time multilingual translation and support interface.
  - Detects input language, translates to English with local Helsinki-NLP / MarianMT models, returns a canned support-style response.
  - FastAPI, langdetect, static HTML UI, Docker and Docker Compose, GitHub Actions pytest, Postman collection.
  - No external translation API and no OpenAI key.
  - The page shows the name without `_HiDevs`. The href still ends in `_HiDevs`. Do not invent a prize, rank, or employer around HiDevs.

Mention only by name and link, unless he adds a description:

- Resume_parsing — https://github.com/AnkithKrishnaBhargav/Resume_parsing — README was not present on `main` when checked (404). Do not describe its features.
- Intelligent-Resume-Analyzer — visible label without `_HiDevs`. Href: https://github.com/AnkithKrishnaBhargav/Intelligent-Resume-Analyzer_HiDevs — README is effectively empty (about 132 bytes). Do not describe features.
- Internals_Basics — https://github.com/AnkithKrishnaBhargav/Internals_Basics — Python, no description read.
- AI-tool- — https://github.com/AnkithKrishnaBhargav/AI-tool- — Python, README title only.
- AI_Projects — https://github.com/AnkithKrishnaBhargav/AI_Projects — no language detected, no description read.
- MPW — see carbon section. Not a separate portfolio piece.

Coursework stays off the main stage, as icon chips under “Coursework”, not a prose line:

- ALA-Algorithms — C — https://github.com/AnkithKrishnaBhargav/ALA-Algorithms
- Datastructures — Python — https://github.com/AnkithKrishnaBhargav/Datastructures
- java_programming — Java — https://github.com/AnkithKrishnaBhargav/java_programming

## Beyond the classroom

The record group title on the page is “Beyond the classroom”.

- Captain, BMS College Cricket team. Dated 2025-present. Detail: “Led match strategy, squad coordination, and on-field decision-making.” Do not restore “since third year”, a lowercase “cricket”, or the shorter strategy sentence.
- NVIDIA AI Summit 2024. Resume line: explored real-world AI applications across industries. Do not invent sessions, talks, or a role beyond attendee / explorer.
- IEEE Computer Society (BMSCE). Active member. Technical discussions and workshops. Do not invent a title or a project shipped for IEEE.

## Claim boundaries

Do not state any of the following. They were not established:

- Numeric Jain index values, firm counts beyond "roughly 1,200", or rupee or tonne figures for a specific allocation run
- Solar error metrics, or the exact baseline behind the 8.3× speedup. The solar repository exists; do not invent what its baseline is.
- Liquidity collapse rates, PnL, or "production" status. It is ongoing.
- That the on-page sketches are the trained policies or the BRSR results. They are labeled as sketches with fictional or illustrative inputs. Do not replace those captions with paper results.
- Awards, ranks, publications with venues, or GPA conversions
- A job title other than Trainee AI Analyst Intern at MathCo
- Anything sourced only from LinkedIn

## Design direction

Owner constraints from 29 September 2026. Reference file on disk: `c:\Users\bharg\Downloads\DESIGN.md` (a Superhuman style extract: “golden hour editorial dashboard”). Follow the adaptation below. Do not rebuild Superhuman’s marketing site (no sign-up, no logo farm, no announcement pill, no fake product screenshots).

### Stack

Vite, React, and TypeScript. One content module holds the facts; landscape and portrait are two compositions of that module. Deploy as a static build.

Type: Inter, the open variable substitute named in the reference. Display headlines use a light cut (`font-variation-settings: "wght" 460`), tight tracking, ink on parchment. The hero name is the exception at 560. The header and rail lockup is 640 and uppercase. One family for the whole page. Tabular numerals on the result figures.

Motion that is already built is described under Current build. Do not turn the hero or the cases back into long pinned scroll tracks. Honor `prefers-reduced-motion`: show the settled frame, no playback.

### Two compositions, not one layout squeezed

Landscape, about 1100px and wider: a desk reading. Sticky blurred header with the name — AIML Engineer lockup, then the section links. The hero places the portrait on one side and the introduction on the other. Above the name is the open-to-work line with a green dot. Under the name is the single-line caps subtitle. There is no location line. After the introduction finishes, a slim card of three keys (9.31 CGPA, Bangalore, B.E - AIML over BMSCE) sits on the portrait. Next is the curiosity band (`CuriosityHero`), then the cases. Each case is a short two-column block: on the left, the short heading, then the numbered kicker, then the larger paper title and the chips; on the right, the figure and the About / Happening / Gained / Stack table. The figure plays on arrival and when the pointer enters. Contact closes on a wine ground.

Portrait, phones and narrow windows: a different page. The header is the two-item bar in Current build (name lockup on the left, scrolling to `#top`; GET IN TOUCH on the right, scrolling to `#contact`). It is not the desktop link row and not a progress rail. The hero leads with the photograph, framed as in Current build (full horizontal scale, cropped at the top of the belt, hairline and 16px radius, no white plate sticking out), then the same introduction (status line, name, caps subtitle, then the sequence), then the three keys once it has finished. The third key reads “B.E - AIML”. The curiosity band follows 56px below those keys, with the written block first and the flow diagram under it. Each case stacks the short heading, the numbered kicker, the larger paper title, the figure, then the fact table. The figure plays when the case comes into view.

Both compositions must be usable. Do not hide a case, a result, or a link on one of them.

### Visual tokens to keep

From the reference, adapted:

- Canvas `#f2f0eb`. Cards that lift are `#ffffff`. Do not set the page background to pure white.
- Text `#292827`. Secondary text `#666666`. Hairline borders `#e3e3e2`. No pure black. No drop shadows. Depth comes from layering and from the dark band.
- Links `#714cb6` only. Violet is not a button fill.
- The one filled action (email / reach) is `#421d24` with white text, radius 16px.
- Lilac `#d4c7ff` is a secondary surface (selected state, quiet chip), not the primary button.
- The curiosity band is full-bleed and used once, between the introduction and Carbon. Its ground is a dark teal gradient (`#003634`, `#003B39`, `#003F3C`), with cyan `#39E6C0` and purple `#A66CFF` only as quiet accents. `--lagoon: #0c4243` remains in the stylesheet and is not the band fill. Do not restore an empty lagoon after Markets.
- Footer and the closing contact ground `#421d24`.
- Card radius 16px. Header blurs (~12px) and gains a 1px border once content passes underneath.
- Comfortable spacing on a 4px scale. Content width about 1200px. Section gaps roughly 64–96px. Left-align headlines and descriptions.

### Figures

Playback is time-based, about 3.2 seconds, when the case enters the view and again on `pointerenter`. It is not tied to how far the visitor scrolls inside the case.

- Carbon: five fictional firms, A–E. Playback moves the need weight from α 0.15 to 1 and the cap from 22% to 72% of their demand. Fairness floor β 0.1. Live utilitarian, Nash, and egalitarian bars, and a Sketch Jain line. The on-page caption is only “Sketch of five fictional firms.” The Jain ordering is stated in Gained, not as a numeric score. Do not put the long caption back.
- Solar: 8.3× and 47% stay above the drawing, and playback still fills a lilac ground behind 47%. Under them, a sun crosses a row of panels. Output bars rise as the sun passes. A forecast line starts off those bars and settles onto them. The state reads Rising, then New site, then Held. No error metric and no named CPU baseline.
- Evacuation: a grid, plus the 85–90% figure. Hazard radius and a drawn route advance through the playback. There is no separate caption under the grid. Do not add one unless he asks.
- Markets: shock chips (`sell_shock`, `liquidity_freeze`, `volatility_spike`, `market_panic`) and a depth drawing. Playback moves from a calm book through sell-off, liquidity freeze, volatility spike, and panic. The state label names the phase. There is no caption under the drawing and no performance number.

### Portrait

Use only `e:\Portfolio\assets\ankith-portrait.jpg` (source `IMG_0803.jpg`). Studio photograph: striped shirt, arms crossed, plain light background. The file is 751×994 and includes the belt and the top of the trousers. Landscape shows that whole frame. Portrait does not.

He also supplied three other pictures. Do not put them on the site:

- `IMG_6222.heic` — outdoor full-length garden shot. Face is too small for the hero.
- `IMG_0940.jpg` — full-length record-store shot. Warm, but the room competes with him.
- `IMG_1111.jpg` — record store, holding a sign that reads “Hi my name is Slim Shady.” The sign fights the name on the page.

Treat the portrait as a photograph with a 16px radius, not a circular avatar. Let the light background sit on the parchment. One portrait only, in the hero. Do not place it in the curiosity band. Alt text: “Ankith Krishna Bhargav.”

Landscape (`.hl__frame`): `aspect-ratio: 751 / 994`, `object-fit: cover`, `object-position: 50% 0`, 16px radius, no border. The three keys sit in `.hl__card` over the lower part of the photo. Do not change this framing, this scale, or this card.

Portrait (`.hp__frame`): the same cover and `object-position: 50% 0`, so the person stays the same size across the width, but `aspect-ratio: 751 / 930`. That keeps the top of the file and ends the visible photograph at about source y 930 of 994, which is the start of the belt. Show the head, shoulders, shirt, crossed arms, and only the top of the belt. Do not show the trousers, and do not zoom back to the old mid-chest crop (absolute offsets in a 470:540 frame). The frame has a 1px `var(--hair)` border, 16px radius, and `overflow: hidden`. There is no offset white plate. Do not put a backplate or white strip outside the rounded image.

### Public contact

All of these go on the page, in both compositions:

- Phone: `+91 9480000019`, link `tel:+919480000019`
- Email: `bhargavankith@gmail.com`, link `mailto:bhargavankith@gmail.com`. This is the wine-filled action.
- Resume download: `assets/Ankith_Krishna_Bhargav_Resume.pdf` matches `Ankith_MainResume.pdf` as copied on 2 October 2026 (381,247 bytes, SHA-256 `8880E8F6F7553DA5EBC942A179A21ACC04DA2A7AA314453DBFB2534F29EF3526`). Do not restore the September PDF. Copy the OneDrive file again only when he says the resume changed.
- LinkedIn: https://www.linkedin.com/in/ankithkrishnabhargav/
- GitHub: https://github.com/AnkithKrishnaBhargav

## Small reference

Owner, 29 September 2026. A light reference only: https://skanda-portfolio-chi-two-3nv0i7kn0j.vercel.app/#home

Use it for clarity of reading, not as a layout or visual system. Do not restyle this site into that one. Do not add project-category filters, a GitHub language graph, testimonial quotes, or a publications section (superseded 12 Dec 2026: a Publications section now exists). He has not supplied quotes. The skills block is already the grouped chips described in Current build. Do not remove those chips, and do not replace them with that other site’s skill UI.

Already reflected, so do not rebuild them from that site:

- The introduction is the sequence and the who paragraph plus the four what paragraphs under Current build, not a general “full ML lifecycle” paragraph and not his site’s section order.
- Carbon, solar, and liquidity open their drafts from “Draft paper.” Evacuation has no paper.
- Contact already includes phone, email, resume, LinkedIn, GitHub, and Bengaluru.
- MathCo is already dated June 2026 – September 2026. Do not add employers that are not in this file.

## Unknowns

- LinkedIn About, featured items, and any experience not on the resume
- What `Resume_parsing`, `Intelligent-Resume-Analyzer_HiDevs`, `Internals_Basics`, `AI-tool-`, and `AI_Projects` actually do
- The body of the three Drive papers beyond their file names (`CCA_paper`, `Solar_op_paper.pdf`, `Review_Paper_LSM.pdf`)
- Domain and hosting

## Phase log

History only. Current build, and the Design direction sections brought in line with it on 2 October 2026, override anything below. Do not restore a tall hero, pinned case tracks, three beats per case, a “Projects” heading, hero KPI cards for 8.3× / 47% / 85–90%, the words “Practice”, the anchor id `practice`, or “as listed on his resume”, solar as a result plate with no drawing, the short lines (“At the limit” and the three like it) as subtitles under the paper titles, an empty lagoon after Markets, a portrait inside the curiosity band, “Fourteen public repositories”, “Education, and alongside the degree”, a draft-paper click that opens a new tab, underlined draft-paper or GitHub links, a trailing arrow on the curiosity cards, a visible section name in the portrait rail, or the hero name at weight 460, the portrait progress rail (segments, “NN / 08”, or a visible section name), “GET IN TOUCH” on the landscape header, the portrait flow above the curiosity copy, the mid-chest portrait crop, a white plate sticking out beside the portrait, or the hero key “BE in AIML”. The internship anchor is `experience`. The portrait name lockup scrolls to `#top`. GET IN TOUCH, portrait only, scrolls to `#contact`.

### Phase 1 — Frame (29 September 2026)

Files added: `package.json`, `package-lock.json`, `.gitignore`, `tsconfig.json`, `vite.config.ts`, `index.html`, `src/main.tsx`, `src/App.tsx`, `src/content.ts`, `src/scroll.ts`, `src/Chapters.tsx`, `src/Landscape.tsx`, `src/Portrait.tsx`, `src/styles.css`. Build output in `dist/`. No files edited outside the new project apart from this log.

Decisions:

- Stack: Vite 8, React 19, TypeScript 7, `@fontsource-variable/inter` (self-hosted, no font CDN). `base: './'` because hosting is unknown. Node was not installed; a portable Node 24 LTS lives in `%LOCALAPPDATA%\node-portable` and is not on the system PATH.
- `src/content.ts` is the only content module. Both compositions read from it. Hero copy is name, location, "Final-year B.E. student in Artificial Intelligence and Machine Learning, BMS College of Engineering, Bengaluru", the through-line sentence verbatim, and the four figures with short source labels.
- Composition switch is a media query at `min-width: 1100px`, rendering `Landscape` or `Portrait` (separate trees, not one responsive layout). `data-layout` on `<html>` scopes CSS.
- Scroll engine (`src/scroll.ts`): one rAF-throttled listener writes progress to a `--p` custom property; `.reveal` elements compute opacity and lift from `--p` between `--a` and `--b` in CSS, so scrolling does not re-render React.
- Landscape hero: 230vh track with a sticky stage. Lead sentence visible at load; the four limits arrive one per scroll step; the white figure card rises over the lower portrait, figures staggered. Photo uses `object-fit: cover`, top-aligned, 16px radius.
- Portrait hero: photo cropped to roughly x 140–610, y 50–590 of the 751×994 source (mid-chest up) via absolute positioning in a 470:540 frame. Name, role, each clause, and each figure card reveal from their own position entering the viewport.
- Portrait navigation: fixed top progress rail, eight segments that fill per section, current label and "NN / 08", segments are anchor links.
- Active section is the last one whose top has crossed a line just below the header or rail (header + 32px, rail + 24px), so anchor jumps activate their own section.
- `prefers-reduced-motion`: reveals forced visible, hero unpinned, no image scale, no smooth scroll.
- Anchors reserved: `carbon`, `solar`, `evacuation`, `markets`, `practice`, `archive`, `record`, `contact`. Each frame has kicker, title, status labels, and the repository link where one exists (none for solar).
- Contact filled now because Design direction requires it in both compositions: wine email action, phone, resume, LinkedIn, GitHub. Resume link points to the existing `assets/Ankith_Krishna_Bhargav_Resume.pdf`; the OneDrive `Ankith_MainResume.pdf` was not copied.
- Contact heading "Write, call, or read the resume." is interface copy, not a fact about him.

Unfinished:

- Case essays and the four scroll-driven figures (carbon sketch, solar plate, evacuation grid, order-book depth).
- Per-case pins with three copy beats (landscape) and sticky figure with sentences underneath (portrait).
- The single full-bleed deep-lagoon `#0c4243` band.
- Contact and footer on the wine `#421d24` ground (currently a white card on parchment).
- Confirm that `assets/Ankith_Krishna_Bhargav_Resume.pdf` matches `Ankith_MainResume.pdf`.
- Archive entries, practice details, record details (education and alongside-the-degree).

### Phase 2 — Content (29 September 2026)

Files edited: `src/content.ts`, `src/Chapters.tsx`, `src/Landscape.tsx`, `src/Portrait.tsx`, `src/styles.css`, and this log. No project files added. `dist/` rebuilt.

Decisions:

- Every reserved section is filled in both compositions: four cases (carbon, solar, evacuation, markets), practice (MathCo, June 2026 – September 2026), archive, record, contact.
- `src/content.ts` gains `cases` (three beats per case plus a `plate`), `practice`, `archive`, `record`, and `skills`. Every number on the page appears in this file. No Jain score, no solar error metric or baseline, no liquidity result.
- Beat labels: carbon "The cap / The weight / The test", solar "The forecast / The search / The budget", evacuation "The problem / The agent / The result", markets "The book / The shock / The scale". Beats are `.beat` items in a `.beats` list, in order, ready for a later phase to step them by scroll progress.
- Each case has a static figure plate (`<figure data-figure="{id}">`). It holds the stated facts: the Jain ordering for carbon (captioned "Ordering only"), 8.3× and 47% for solar, 85–90% plus the README reward table for evacuation, and the four shock names as lilac chips for markets. An empty `.plate__room` between the lead and the fact rows reserves space for the sketch. It is hidden in portrait.
- Landscape case = pinned spread: copy and beats on the left in normal flow (each beat at least 56vh tall), and the plate `position: sticky` on the right for the length of the case. Portrait case = head, then plate, then beats stacked, each beat arriving with the existing `Rise` entrance reveal. No scroll-scrubbed figure was added.
- Solar has no repository link. MPW is not shown anywhere. The archive gives full entries only to `Multi-Agent-Data-Transformer` and `Real-Time-Multilingual-Query-Handler_HiDevs`. It lists the five others by name and link, and has one coursework line (ALA-Algorithms, Datastructures, java_programming).
- The record is a ledger: education (B.E., XII) and "Alongside the degree" (cricket captain, NVIDIA AI Summit 2024, IEEE Computer Society BMSCE). Skills close the record as one prose line, grouped in the resume's order and introduced as "Skills, as listed on his resume".
- The record heading changed to "Education, and alongside the degree" (interface copy). Its meta line was dropped because the ledger carries the same facts.
- Contact and footer now sit on the wine `#421d24` ground, full-bleed in both compositions. The contact links stay on a white card so the wine email action and the violet links keep their contrast. To allow the full-bleed contact, the portrait width limit (560px) moved from `main.pt` onto each section.
- Resume: `assets/Ankith_Krishna_Bhargav_Resume.pdf` has the same SHA-256 as `Ankith_MainResume.pdf`, so nothing was copied. The build serves it as `application/pdf`, 312,952 bytes, with the `download` attribute set.
- Checked with headless Edge at 390×844, 1100×760, and 1440×900, plus reduced motion. All eight sections are present, three beats and one plate per case, no horizontal overflow, contact and footer on wine, and the five contact links resolve (`tel:+919480000019`, `mailto:bhargavankith@gmail.com`, the resume PDF, LinkedIn, GitHub). The check script and screenshots live in `%TEMP%`, outside the project.

Unfinished:

- The four scroll-driven figures (carbon sketch, evacuation grid, order-book depth; solar stays a result plate). They go into `.plate__room` / `[data-figure]`.
- Stepping the beats by scroll progress inside the landscape pin, and the sticky top figure with sentences underneath in portrait.
- The single full-bleed deep-lagoon `#0c4243` band.
- Loading the page with a hash (for example `/#carbon`) was not re-checked. On one test load it appeared to stay at the top, possibly because smooth scrolling was still running.

### Phase 3 — Figures (29 September 2026)

Files added: `src/allocate.ts`, `src/Sketch.tsx`. Files edited: `src/content.ts`, `src/Chapters.tsx`, `src/Landscape.tsx`, `src/Portrait.tsx`, `src/scroll.ts`, `src/styles.css`, and this log. Beat prose, contact links, and the stated results were not changed.

Decisions:

- Each case is a scroll track. Progress steps the three beats and scrubs that case’s figure. Landscape pins a two-column stage: the current beat on the left, the figure on the right. Portrait keeps the title and repository link above the pin, sticks the figure under the rail, and shows one sentence underneath; the fact rows follow the pin.
- `prefers-reduced-motion` leaves every beat in place, unpins the stage, and draws the end frame.
- Carbon is five fictional firms, A–E, not the BRSR extract. Progress moves the need weight from α 0.15 to 1 and the cap from 22% to 72% of their demand. The fairness floor stays at β 0.1. The sketch shows live utilitarian, Nash, and egalitarian bars and a Sketch Jain line. The caption says the firms are fictional and that the BRSR tests assert Jain(utilitarian) < Jain(NSW) < Jain(egalitarian), with no numeric Jain score from the paper. Across that scrub the sketch index keeps the same order.
- Solar stays a result plate: 8.3× and 47% only. Scroll fills a lilac ground behind 47%. No chart and no error metric.
- Evacuation is a grid. Hazard radius and a drawn route advance with the section. The caption calls it an environment sketch and restates trained Q-agent success of about 85–90%.
- Markets is a depth drawing that moves from a calm book into a sell shock. The caption names sell-off, liquidity freeze, volatility spike, and panic, and calls the drawing a sketch. No performance number was added.
- One full-bleed `#0c4243` band sits after Markets and before Experience. It is 64vh on the desk and 100dvh on the phone. The internship block is labeled Experience, not Practice.

Unfinished:

- A very short phone (under about 640px tall) can crowd the sentence against the bottom of the sticky stage.
- Loading with a hash was not re-checked.

### Papers and solar repository (30 September 2026)

Files edited: `src/content.ts`, `src/Chapters.tsx`, and this log.

Decisions:

- Carbon paper (`CCA_paper`): https://drive.google.com/file/d/1kmshpYIib6k7k-mBQUZ8Dxhrh8TwCBZe/view?usp=drive_link
- Solar paper (`Solar_op_paper.pdf`): https://drive.google.com/file/d/1yAqXACZc46imeZiM6Bzgz5QiZVSLTsTA/view?usp=drive_link
- Liquidity paper (`Review_Paper_LSM.pdf`): https://drive.google.com/file/d/19K4SyiHBeWw9s7q9oDLaBdnwU1767gxz/view?usp=drive_link
- Solar repository, which he identified as the second project: https://github.com/AnkithKrishnaBhargav/SolarOutput_LSTM_CUDA
- Each of those three cases opens its draft from the words “Draft paper”. There is no separate Paper link. Evacuation has no paper. No separate publications section was added. The 8.3× and 47% lines were not changed.
- “Draft paper” opens a preview dialog at about 82vw by 85vh. The iframe is the Drive preview and can be scrolled. Clicking the dimmed page, Close, or Escape dismisses it. Do not cover the iframe with a link that opens a new tab.
- The hero sentence is first person: “I build models…”

### Project playback (30 September 2026)

Files edited: `src/scroll.ts`, `src/Sketch.tsx`, `src/Landscape.tsx`, `src/Portrait.tsx`, `src/styles.css`, and this log.

Decisions:

- Removed the 320vh / 300vh pinned case tracks. Each project is only as tall as its copy and figure. All three beats stay visible.
- The figure plays for about 3.2 seconds when the case scrolls into view, and again from the start on `pointerenter`. Reduced motion shows the end frame.

### Introduction (30 September 2026)

Files added: `src/Intro.tsx`. Files edited: `src/content.ts`, `src/App.tsx`, `src/Landscape.tsx`, `src/Portrait.tsx`, `src/styles.css`, and this log.

Decisions:

- The hero is no longer a tall scroll. On each refresh it plays “Who am I?”, then the short introduction, then “What I do?”, then the full introduction. After that, only the complete introduction, portrait, and three keys remain. Resizing the window does not replay it. Reduced motion shows the finished introduction immediately.

### Site as of the evening of 30 September 2026

Files added: `src/CuriosityHero.tsx`. Dependency added: `@fontsource/caveat`. Files edited: `src/content.ts`, `src/Chapters.tsx`, `src/main.tsx`, `src/styles.css`, and this log.

Decisions, already reflected above. Do not undo them:

- The empty lagoon after Markets was removed. `CuriosityHero` is the dark band between the introduction and Carbon. It has no photograph.
- Archive title is “Smaller things I’ve built.” The fourteen-repositories line is gone. Visible repo names omit `_HiDevs`; hrefs keep it.
- Record title is “Education, and beyond”. The second group is “Beyond the classroom”. Cricket copy and the PCMC line are the strings in `src/content.ts`. The education ledger was restyled in place and is not a set of cards.
- Draft-paper preview stays on the page at about 82vw by 85vh and scrolls there.

### Site as of 1 October 2026

Files added: `src/tilt.ts`. Files edited: `src/content.ts`, `src/Intro.tsx`, `src/Chapters.tsx`, `src/CuriosityHero.tsx`, `src/Landscape.tsx`, `src/Portrait.tsx`, `src/scroll.ts`, `src/styles.css`, and this log.

Decisions, already reflected above. Do not undo them:

- Header and portrait rail show `person.name` — `person.mark` (“AIML Engineer”), uppercase. The portrait section name is visually hidden.
- The introduction has the green-dot status line above the name and the single-line caps subtitle under it. The hero name is weight 560. No italic quote was added.
- Portrait-only, the curiosity band has `margin-top: 56px`. Portrait flow notes and the measured narrow connectors stay as settled. The three curiosity cards have no arrow.
- Draft paper, project GitHub links, the archive profile link, the described-repo icons and stack chips, and the Also public / Coursework chips are the pill treatment. Status words stay plain.
- Cursor tilt is on curiosity cards, project plates, described archive cards, and the three keys only, with the angles, listeners, and media queries in Current build.

### Site as of the afternoon of 1 October 2026

Files edited: `src/tilt.ts`, `src/scroll.ts`, `src/Chapters.tsx`, `src/CuriosityHero.tsx`, `src/styles.css`, and this log. No files added.

Decisions, already reflected in Current build. Do not undo them, and do not treat the tilt paragraph in the entry above as current:

- One tilt only: `useCardTilt` plus `Tilt`. `Rise` calls that hook when `tilt > 0`. Variables are `--rotate-x`, `--rotate-y`, `--mouse-x`, `--mouse-y`. The edge is ±2.5° (`* 5`). Class is `tilt-card`. A reveal plus tilt is `.reveal.tilt-card`. No scale, no `translateZ`, no requestAnimationFrame, no coarse-pointer `transform: none`.
- Each Experience column (`li.point`) tilts. `ul.points` does not. On the desk the panel is `overflow: visible`, each column paints `background: var(--card)`, and the outer corners stay at 16px, so it still reads as one white panel when the pointer is away.
- Curiosity flow nodes, including “What if...?”, are `Tilt` elements. The connector SVG stays `pointer-events: none`.
- Landscape `.case__layout` has the same hairline and 24px padding-top as `.landscape .ch__in`, so Carbon, Solar, Evacuation, and Markets show the section break.

### Site as of 2 October 2026

Files edited: `assets/Ankith_Krishna_Bhargav_Resume.pdf`, `src/content.ts`, `src/Portrait.tsx`, `src/styles.css`, and this log. No files added. `src/Landscape.tsx` was not edited.

Decisions, already reflected in Current build and Design direction. Do not undo them, and do not treat the portrait rail, the mid-chest crop, or “BE in AIML” in the entries above as current:

- The resume asset was replaced with `Ankith_MainResume.pdf` from that morning: 381,247 bytes, SHA-256 `8880E8F6F7553DA5EBC942A179A21ACC04DA2A7AA314453DBFB2534F29EF3526`. Download name unchanged. The September file was 312,952 bytes.
- Portrait header only: name lockup on the left links to `#top`; `GET IN TOUCH ↗` on the right links to `#contact`. The arrow alone is the teal-to-purple gradient. The progress rail is gone. The landscape header is the name lockup plus the section links.
- Portrait curiosity: `.curiosity__copy` is `order: -1`, so the written block is above the flow. Landscape stays flow left, copy right.
- Portrait photo: `.hp__frame` is `aspect-ratio: 751 / 930`, `object-fit: cover`, `object-position: 50% 0`, 16px radius, 1px hairline, no offset plate. The crop ends at the top of the belt. Landscape `.hl__frame` stays `751 / 994` with no border.
- Hero key value is `B.E - AIML`. Label stays `BMSCE`.

### December 2026 update (12 December 2026)

Files edited: `assets/Ankith_Krishna_Bhargav_Resume.pdf`, `src/App.tsx`, `src/Chapters.tsx`, `src/CuriosityHero.tsx`, `src/Intro.tsx`, `src/Landscape.tsx`, `src/Portrait.tsx`, `src/content.ts`, `src/styles.css`, and this log. Removed `assets/Ankith_MainResume.pdf` after copying its bytes over `assets/Ankith_Krishna_Bhargav_Resume.pdf`.

Decisions:

- Section order updated to Hero → Curiosity band → Experience → Publications → Markets → Solar → Carbon → Evacuation → Archive → Record → Contact. `CuriosityHero` CTA now points to `#markets`. Case kickers renumbered `01 · Markets`, `02 · Solar`, `03 · Carbon`, `04 · Evacuation`. Markets copy was left untouched for a separate pass.
- Hero replaced in both Landscape and Portrait: removed `useIntroPhase` timer sequence and `intro.who` / `intro.what`. Added two-line headline (“I build AI for when things” + rotating `--violet` phrases: “get unpredictable.”, “stop being fair.”, “start to break.”, “need to scale.”; ~2.3s hold + 350ms cross-fade; fixed sizer height so layout never shifts; `prefers-reduced-motion` stays on “get unpredictable.”; `aria-live="off"` with screen-reader text for the first phrase only and `aria-hidden` on rotating copies), BMSCE line, new paragraph, non-tilting Publications link card (`#publications`, border turns `--lilac` on hover, wraps CTA under sub-line on narrow phones), and keys visible immediately.
- Added `#publications` (`ChapterId: 'publications'`, nav label “Publications”, title “Research, written up.”) in both Landscape (two-column ledger rows) and Portrait (single-column rows), with Published (green tint) and Draft (neutral) badges, Ankith highlighted in ink weight 500, and `.ch__chip` pills for IEEE ICSIT 2026, IJASI 2026, and the carbon draft manuscript. Reused the existing Drive preview dialog for “Read paper” / “Read draft”. Landscape header uses fluid sizing so all 9 nav items fit on a single line at 1100px as well as 1440px.
- Updated case paper chips: Solar “IEEE paper” (Drive preview) + “IEEE Xplore” pill; Markets “IJASI paper” (Drive preview) + “DOI” pill; Carbon keeps “Draft paper”; Evacuation unchanged.
- Updated CGPA to `9.36` in hero keys and Record, added “KCET rank 2204” as its own line under JEE Mains in Record, and replaced `assets/Ankith_Krishna_Bhargav_Resume.pdf` with `Ankith_MainResume.pdf` (334,436 bytes, SHA-256 `5DC06E8A0DD4BA3FC59B8DFE6AE46803089FCA3EC97000A0C380E5D3EA1CA996`).
- Verified `npm run build` and tested the live Vite dev server at 320px, 390px, 1100px, and 1440px plus `prefers-reduced-motion: reduce`: nav order and active highlight, `#experience` / `#publications` / `#markets` anchors, zero headline wrap or layout shift, publications card scroll, Drive preview open/close from new chips, zero horizontal overflow, and resume PDF fetch (`200`, `application/pdf`, 334,436 bytes).

### Late December 2026 update — second pass (12 December 2026)

Files edited: `src/CuriosityHero.tsx`, `src/content.ts`, `src/Sketch.tsx`, `src/styles.css`, and `context.md`.

Decisions:

- Replaced the curiosity flow diagram in `src/CuriosityHero.tsx` and `src/styles.css`. Removed the scattered absolute node slots, `FlowConnector` measuring code, wide/narrow hand-drawn paths, and return arcs. Copy column, band background, landscape 55/45 split, portrait copy-first order (`order: -1`), portrait 56px top spacing, and the `#markets` link are unchanged.
- Landscape curiosity flow is now a single 680 × 450 proportional ring (`container-type: inline-size`) with a 1.5px cyan-to-purple gradient circle (`55%` opacity), borderless non-tilting centre text (“a random question” / “What if...?” / “every project starts here”), five clockwise `Tilt` step pills at 72° intervals (`01` Research, `02` Prototype, `03` Break it, `04` Understand, `05` Ship it) keeping their icons and cyan numbers, five clockwise chevrons halfway between pills, and Caveat notes outside the ring beside each pill.
- Portrait curiosity flow is now a vertical numbered list: “a random question” / “What if...?” header, five rows with 26px numbered circles (cyan border on 01–04, purple border on 05) connected by a 1px cyan-to-purple line, title and Caveat note per row, and “↺ ...and back to the next question” underneath.
- Rewrote the Markets case in `src/content.ts` (and added multi-line `PlateRow.v` support in `CaseFacts` in `src/Sketch.tsx` without touching `BookSketch`): renamed visible nav label to “Liquidity” and kicker to “01 · Liquidity” while keeping anchor id `markets` unchanged; updated `subtitle` to “Liquidity Lab: how electronic markets break”, About, Happening, three Gained lines, and the 12 Stack chips (`C++20` through `Vite`). Heading, figure, Shocks chips, “Ongoing”, and GitHub / IJASI paper / DOI chips are unchanged; Skills block untouched; none of the unsupported claims appear on the page.
- Verified `npm run build` and checked 320px, 390px, 1100px, and 1440px in the browser: zero overlaps or clipping on the ring at 1100px and 1440px, single-line landscape nav with “Liquidity”, zero horizontal overflow on portrait at 320px and 390px, curiosity copy column unchanged, Liquidity table shows the new rows and stack, and the depth figure is unchanged.



