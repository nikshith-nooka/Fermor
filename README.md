<p align="center"><img src="docs/banner.svg" alt="Fermor homepage concept: know where your money stands, then make the next move" width="100%"></p>

<p align="center">
  <a href="https://github.com/nikshith-nooka/Fermor/actions/workflows/ci.yml"><img src="https://github.com/nikshith-nooka/Fermor/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI"></a>
  <img src="https://img.shields.io/badge/licence-not%20chosen%20yet-lightgrey" alt="Licence: not chosen yet">
  <a href="https://fermor.nikshith.cv"><img src="https://img.shields.io/badge/live-fermor.nikshith.cv-1d5a45" alt="Live site"></a>
</p>

# Fermor — homepage concept

A homepage for [Fermor](https://fermor.in) where the hero is a working Financial Health Score, built for a frontend
assignment. **Assignment project, not affiliated with Fermor.** The site is `noindex` so it is never mistaken for
Fermor's own.

**Live:** https://fermor.nikshith.cv · Audit and evidence: [docs/AUDIT.md](docs/AUDIT.md) · Security: [SECURITY.md](SECURITY.md)

| Desktop | Mobile (Pixel 7) |
|---|---|
| ![Homepage on a 1440 px screen](docs/screenshots/home-desktop.png) | ![Homepage on a phone](docs/screenshots/home-mobile.png) |
| ![Help box on /about answering "Do you store my data?"](docs/screenshots/help-desktop.png) | ![Help box on a phone](docs/screenshots/help-mobile.png) |

The site has one light theme (warm paper, deep green); it does not switch with the system dark setting, so there are
no dark screenshots.

## What it does

- **Scores your money in thirty seconds:** four sliders and one choice give a Financial Health Score out of 100 and
  one next step, aimed at your weakest area.
- **Shows what a SIP could grow to:** monthly amount, period, assumed return and an optional 10% yearly step-up,
  drawn as a chart.
- **Sends nothing:** both run in your browser. No account, cookies, analytics or third-party scripts.

## Features

| Feature | Where | How it works |
|---|---|---|
| Financial Health Score | `/` hero | `src/lib/money.ts`: four pillars, 25 points each (table below) |
| SIP forecast | `/#grow` | `sipSeries()` in `money.ts`, hand-written SVG chart |
| Calculator answers | `/#tools` | Fixed worked examples (not clickable) |
| Sample month and net worth | `/#understand` | Sample data, labelled as such |
| Questions about this site | `/about` | Keyword search (BM25) over written answers, `src/lib/help.ts` |
| Real 404 | any other path | `404.html` with status 404 (`not_found_handling`) |

## Architecture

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

![The visitor gets a static page from Next.js; in the browser the Health Score and SIP forecast components call money.ts](docs/architecture.svg)

![Sequence: a slider change updates the HealthCheck state, money.ts returns a score and next step, and the page shows and announces it](docs/health-score.svg)

## AI map

| Part | Kind | What runs |
|---|---|---|
| Health Score and next step | Rules | Rules of thumb in `money.ts` (not advice) |
| SIP forecast | Rules | Compound-growth maths in `money.ts` |
| Questions about this site | Ours (retrieval, no model) | BM25 keyword match over 23 written answers; picks one, never writes new text; off-topic gets "no answer" |
| Trained or pretrained models | None | Not used |
| Gemini | None | Not used (no key) |

There is no trained model, so there is no model card. The help box's measured accuracy is in
`src/lib/help.test.ts` (run by `npm test`): 20/20 on the 20 visitor questions (18/20 on the first run, before
tuning), 8/10 on 10 held-out questions, 7/7 off-topic, Hindi, Telugu, emoji, script and empty inputs refused.

## Health Score logic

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

## The idea

Fermor's promise is "understand, act, grow". The current homepage explains that across ten feature sections. This
page lets a visitor *do* it instead.

- **The hero is the product.** A finance homepage earns trust faster by being useful in thirty seconds than by
  describing features.
- **Three chapters, one per verb.** *Understand* (a sample month and net worth), *Act* (calculators framed as the
  questions people ask, with fixed example answers), *Grow* (the SIP forecast).
- **Then trust, before the ask.** A dark band that says why Fermor is free and what happens to your numbers, a
  short FAQ, then the app band, which says plainly that there is no app or sign-up here.

Seven sections instead of ten. **Who it's for:** salaried people in India, roughly 22–35, managing their first SIPs,
EMIs and tax-regime choices, so the copy uses EPF, PPF, CIBIL and old-vs-new regime, and amounts are formatted the
Indian way (₹1,50,000, ₹23.2 L, ₹1.4 Cr).

**Design:** editorial, not dashboard. Warm paper, near-black ink, one deep green accent and a saffron for "needs
attention". Newsreader (serif, self-hosted subset) for headlines, IBM Plex Sans for UI, tabular figures for money.
No gradient blobs, glassmorphism, icon grids or stock illustrations; the only visuals are data. These colours and
fonts are this concept's own, not fermor.in's (Inter + Poppins, mint/deep green).

## Tech stack

Next.js 16 (App Router, `output: "export"`), React 19, TypeScript, Tailwind CSS v4. No other runtime dependencies.
Hosting: a Cloudflare Worker with static assets (`wrangler.jsonc`). Tests: Node's test runner, Playwright,
axe-core.

```
src/app/          pages (/, /about, /privacy, not-found), layout, sitemap, robots, styles, icon
src/components/   HealthCheck, Forecast, Slider, HelpBox, Nav, Footer, Prose
src/lib/          money.ts, help.ts, pages.ts (the page list), unit tests
scripts/          csp-hashes.mjs (hashes inline scripts and styles after the build)
cloudflare/       worker.js (CSP hashes, gzip)
e2e/              Playwright tests (routes, axe, help box, offline, keyboard, visual)
```

## Quick start

```bash
npm ci
npm run dev     # http://localhost:3000
npm run build   # static export to out/, then CSP hashes (needs internet the first time, for IBM Plex Sans)
npm run deploy  # build + wrangler deploy, stamped "commit <sha>"
```

Needs a Node.js version that runs TypeScript tests directly (CI uses 24).

## Environment variables

None. There is no backend, database, key or secret.

## Tests

```bash
npm run build
npm test            # unit: money maths, help box accuracy, colour contrast, routes = sitemap = pages, CSP hashes
npm run test:ci     # the same with line coverage and JUnit XML in results/
npm run e2e         # Playwright, Chromium on 9 device profiles, against wrangler dev serving out/
E2E_BROWSERS=firefox,webkit npm run e2e   # Firefox (3 desktop sizes) and WebKit (9 profiles)
npm run check:live  # status codes, titles and sitemap on https://fermor.nikshith.cv
```

CI (`.github/workflows/ci.yml`) runs audit, lint, build, type check, unit tests with coverage, and the e2e, axe and
visual tests on Chromium (9 profiles), plus a second job on Firefox and WebKit. Retries are off. JUnit XML is
uploaded as an artifact. Device profiles: iPhone SE, iPhone 15, Pixel 7, Galaxy S24, iPad (gen 7) portrait and
landscape, 1366×768, 1920×1080, 2560×1440.

## Security

Content-Security-Policy with no `unsafe-inline`: inline scripts and styles are allowed by hash, per page, by the
Worker. `frame-ancestors 'none'`, HSTS, nosniff, Referrer-Policy, Permissions-Policy, COOP/COEP/CORP. Dependabot,
CodeQL and secret scanning are on. Report problems through [GitHub security advisories](SECURITY.md).

## Offline

Once a page has loaded, the Health Score, the forecast and the help box keep working without a connection: they
run in the browser and fetch nothing. There is no service worker, so a reload while offline shows the browser's
offline page. Nothing on the site needs a server to answer.

## Accessibility

Native range inputs, radios and `<details>`, so keyboard and screen readers work. Visible focus rings, a skip link,
live score announcement, `prefers-reduced-motion` respected. axe finds no serious or critical issues on any page
(CI, 9 profiles), and no page scrolls sideways from 320 px to 2560 px or at 200% zoom.

## Not built (on purpose)

Auth, real account linking, individual calculator pages and an app. Those are the product, not the homepage.

## Roadmap

- Make the calculator list work (one calculator at a time, in the browser like the score).
- A service worker so the page also opens offline after a first visit.
- Old-vs-new tax regime comparison as the next interactive piece.

## Citation and licence

Cite with [CITATION.cff](CITATION.cff). No licence has been chosen for this repository yet. Newsreader is under the
SIL Open Font License 1.1 (`src/fonts/OFL.txt`).
