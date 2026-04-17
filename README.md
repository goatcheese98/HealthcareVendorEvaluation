# AI Vendor Evaluation Workbench

A portfolio-grade, browser-only decision-support sandbox for thinking through AI vendor selection in a small specialty healthcare practice. Built as a conceptual tool, not a procurement platform.

> **Mock data only.** Vendors, scores, and evaluations are fictional or illustrative. This is not legal advice, not a compliance certification, and not a real vendor assessment. PIPEDA, PHIPA, and HIPAA appear only as evaluation lenses, never as regulatory determinations.

---

## Why this exists

The app is a portfolio artifact for a student applying to an "Agentic AI & Healthcare Automation" internship. It is designed to demonstrate:

- Structured product thinking about AI tool selection in a clinical-adjacent context.
- Practical evaluation of vendors across privacy, auditability, human oversight, workflow fit, and implementation complexity.
- Compliance-aware framing, with BC-relevant privacy frameworks (PIPEDA, PHIPA) foregrounded over HIPAA.
- Responsible tone — no overstated claims, no black-box scoring, explicit guardrails.

---

## Features

- **Overview dashboard** — summary stats, comparison radar across top vendors, methodology walkthrough.
- **Vendor comparison workspace** — six fictional vendor archetypes, sortable and filterable, with a full detail drawer per vendor (data handling, audit posture, integration fit for Google Workspace / Microsoft 365 / patient management software, strengths, risks, open questions).
- **Scenario & weighting panel** — five clinic scenarios (inbox triage, parent communication, documentation, scheduling, internal SOP/knowledge) with adjustable 0–10 sliders across eight evaluation dimensions. Rankings update live.
- **Recommendation summary** — structured, print-friendly read-out of the top pick under current weights, with guardrails before adoption and an explicit "what this tool does not decide" section.
- Tradeoff scatter plot showing privacy vs. ease-of-implementation across vendors.
- Visible disclaimer in multiple places — banner, section labels, footer, per-section chips.

---

## Scoring model

All scoring is transparent and traceable in the UI.

```
weighted_score = Σ (dimension_score × dimension_weight) / Σ (weights) × 10
```

- Dimension scores are 0–10, set in mock data (`src/data/vendors.ts`).
- Dimension weights are 0–10, driven by the scenario defaults and the user's slider adjustments.
- The result is rescaled to a 0–100 range for readability.
- Every contribution is visible in the recommendation view and the vendor detail drawer — no black-box ranking.

The eight evaluation dimensions are:

1. Privacy & data handling
2. Auditability
3. Human-in-the-loop control
4. Ease of implementation
5. Workflow fit
6. Scalability
7. Cost efficiency
8. Staff adoption risk (higher score = lower risk)

See `src/scoring/index.ts` and `src/data/dimensions.ts` for the canonical definitions.

---

## Project structure

```
src/
  App.tsx                 Tabbed layout and header/footer
  main.tsx                Entry
  index.css               Tailwind + shared primitives (slider, print, animations)
  types.ts                Shared TypeScript types
  store.ts                Zustand store (scenario + weights only)
  data/
    dimensions.ts         Canonical dimension definitions
    scenarios.ts          Five clinic scenarios with default weight profiles
    vendors.ts            Six fictional vendor archetypes
  scoring/
    index.ts              Pure scoring logic — no UI
  components/             Reusable UI primitives (Chip, StatCard, charts, drawer)
  sections/               One file per top-level tab
```

Mock data lives in `src/data/`. Scoring logic lives in `src/scoring/`. Neither touches the DOM.

---

## Running locally with Bun

Requires [Bun](https://bun.sh) 1.1+.

```bash
bun install
bun run dev
```

The dev server runs at `http://localhost:5173`.

Other scripts:

```bash
bun run build       # typecheck + production build to dist/
bun run preview     # preview the production build
bun run typecheck   # TypeScript check only
```

---

## Deploying to Cloudflare Pages

This is a fully static site — no backend, no auth, no database, no SSR.

**Option 1: Git-connected deploy.**

1. Push this repo to GitHub/GitLab.
2. In Cloudflare Pages, create a new project and connect the repo.
3. Set the build configuration:
   - **Framework preset:** None
   - **Build command:** `bun run build`
   - **Build output directory:** `dist`
   - **Node/Bun version:** 1.1+
4. Deploy. Each push to `main` publishes a new version.

**Option 2: Direct upload.**

```bash
bun run build
npx wrangler pages deploy dist
```

No environment variables or runtime secrets are required. The app runs entirely client-side.

---

## Design notes

- **Tone:** measured, analytical, operations-focused. No startup hype, no cyberpunk aesthetics.
- **Typography:** Instrument Serif for display, Inter for body.
- **Color:** warm neutrals (paper, ink) with a restrained muted-teal accent. Flag tones (amber/red/green) only for status indicators.
- **Motion:** subtle fade-in on tab change; slider thumbs scale on hover. No gratuitous animation.
- **Print:** the Recommendation section is laid out to print cleanly via `@media print` — no PDF library.

---

## What this project is not

- Not a real vendor assessment platform.
- Not a real procurement tool.
- Not a legal or compliance determination.
- Not an autonomous agent system — the "agentic" framing of the target role is reflected in the evaluation dimensions, not in a live agent.
- Not a demonstration of production-ready patient data handling.
