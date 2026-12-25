# Fermor homepage concept

A homepage concept for [Fermor](https://fermor.in) where the hero is a working Financial Health Score: move four sliders, get a score out of 100 and one next step.

> **This is an assignment project. It is not affiliated with Fermor.** It was built for a frontend assignment. The site is `noindex` so it is never mistaken for Fermor's own.

[Live site](https://fermor.nikshith.cv) · [![CI](https://github.com/nikshith-nooka/Fermor/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/nikshith-nooka/Fermor/actions/workflows/ci.yml) · [Audit and evidence](docs/AUDIT.md) · [Security](SECURITY.md)

![Homepage on a 1440 px screen](docs/screenshots/home-desktop.png)

More screenshots are in [docs/features.md](docs/features.md#screenshots).

## What it does

- **Scores your money in thirty seconds:** four sliders and one choice give a Financial Health Score out of 100 and
  one next step, aimed at your weakest area.
- **Shows what a SIP could grow to:** monthly amount, period, assumed return and an optional 10% yearly step-up,
  drawn as a chart.
- **Sends nothing:** both run in your browser. No account, cookies, analytics or third-party scripts.
- **Answers questions about the site:** a help box on `/about` picks one of the written answers, or says it has no answer.

The full feature table is in [docs/features.md](docs/features.md), and the reasoning behind the page is in [docs/design.md](docs/design.md).

## How it works

The site is a static export. Both tools run in the browser and call `src/lib/money.ts`. There is no backend, database, key or secret, and no trained or hosted model is used.

```mermaid
flowchart LR
  V[Visitor's browser] -->|GET page| W[Cloudflare Worker<br>cloudflare/worker.js]
  W -->|ASSETS binding| A[out/: static export<br>HTML, JS, CSS, fonts]
  W -->|adds per-page CSP hashes,<br>gzips HTML| V
  subgraph In the browser
    HC[HealthCheck] --> M[money.ts]
    F[Forecast] --> M
    H[HelpBox] --> K[help.ts<br>BM25 over written answers]
  end
  V --- HC & F & H
```

Next.js 16 (App Router, `output: "export"`), React 19, TypeScript, Tailwind CSS v4. No other runtime dependencies.
Hosting: a Cloudflare Worker with static assets (`wrangler.jsonc`). Tests: Node's test runner, Playwright,
axe-core.

### Health Score logic

`src/lib/money.ts`. Four pillars, 25 points each, using common rules of thumb (not advice):

| Pillar | Full marks at |
|---|---|
| Saving | 20% of take-home invested |
| Debt | EMIs ≤ 20% of take-home (zero at 50%) |
| Safety net | 6 months of spending in reach |
| Insurance | Health + term cover |

The lowest-scoring pillar becomes "your next step" (ties go to saving, then debt, then safety net), with a rupee
amount where one makes sense. Within half a point of full marks, no step is shown. EMIs plus investments are capped
at take-home, and spending is floored at 10% of income so the safety-net maths stays honest.

## Results

There is no trained model, so there is no model card. The measured parts are:

- **Help box:** 20/20 on the 20 visitor questions (18/20 on the first run, before tuning), 8/10 on 10 held-out questions, and 7/7 off-topic, Hindi, Telugu, emoji, script and empty inputs refused. The cases are in `src/lib/help.test.ts`, run by `npm test`.
- **Accessibility:** axe finds no serious or critical issues on any page (CI, 9 device profiles), and no page scrolls sideways from 320 px to 2560 px or at 200% zoom.

The Health Score and the SIP forecast are rules of thumb and compound-growth maths, not advice. The audit is in [docs/AUDIT.md](docs/AUDIT.md).

## Run it locally

```bash
npm ci
npm run dev     # http://localhost:3000
npm run build   # static export to out/, then CSP hashes (needs internet the first time, for IBM Plex Sans)
npm run deploy  # build + wrangler deploy, stamped "commit <sha>"
```

Needs a Node.js version that runs TypeScript tests directly (CI uses 24).

There are no environment variables.

| Command | What it does |
|---|---|
| `npm run lint` | ESLint |
| `npm test` | Unit tests: money maths, help box accuracy, colour contrast, routes, CSP hashes. Run `npm run build` first |
| `npm run preview` | Serves `out/` with `wrangler dev` on port 8788 |
| `npm run e2e` | Playwright tests against `wrangler dev` serving `out/` |

The full test list, CI, security headers, offline behaviour and accessibility are in the [development guide](docs/development.md).

## Project layout

```
src/app/          pages (/, /about, /privacy, not-found), layout, sitemap, robots, styles, icon
src/components/   HealthCheck, Forecast, Slider, HelpBox, Nav, Footer, Prose
src/lib/          money.ts, help.ts, pages.ts (the page list), unit tests
scripts/          csp-hashes.mjs (hashes inline scripts and styles after the build)
cloudflare/       worker.js (CSP hashes, gzip)
e2e/              Playwright tests (routes, axe, help box, offline, keyboard, visual)
```

## Data and licences

- No visitor data is collected: no account, cookies, analytics or third-party scripts. The numbers you enter stay in your browser.
- The sample month and net worth on the page are sample data, labelled as such.
- Newsreader is under the SIL Open Font License 1.1 (`src/fonts/OFL.txt`).
- No licence has been chosen for this repository yet.
- Cite with [CITATION.cff](CITATION.cff).

## Limitations

- This is a concept, not Fermor's site. Not built, on purpose: auth, real account linking, individual calculator pages and an app. Those are the product, not the homepage.
- The calculator answers are fixed worked examples and are not clickable.
- There is no service worker, so a reload while offline shows the browser's offline page.
- The site has one light theme (warm paper, deep green); it does not switch with the system dark setting, so there are no dark screenshots.

## Roadmap

- Make the calculator list work (one calculator at a time, in the browser like the score).
- A service worker so the page also opens offline after a first visit.
- Old-vs-new tax regime comparison as the next interactive piece.
