# Fermor — homepage

A new homepage for [Fermor](https://fermor.in), built for the frontend assignment. **Assignment project, not affiliated with Fermor.**

**Live:** https://fermor.nikshith.cv (Cloudflare Workers static assets). Audit and evidence: [docs/AUDIT.md](docs/AUDIT.md).

## Run it

```bash
npm ci
npm run dev     # http://localhost:3000
npm run lint
npm run build   # static export to out/ (needs internet the first time, to fetch the Google fonts)
npm test        # after build: money maths, colour contrast, routes = sitemap = built pages = 404 handling
npm run e2e     # Playwright (desktop + Pixel 7) against `wrangler dev` serving out/
npm run deploy  # build + wrangler deploy, stamped "commit <sha>"
npm run check:live  # status codes, titles and sitemap on https://fermor.nikshith.cv
```

Pages: `/`, `/about`, `/privacy` (one list in `src/lib/pages.ts`). Anything else, including `/admin`, `/login`, `/api/*` and missing files, gets the not-found page with status 404.

Needs a Node.js version that runs TypeScript tests directly (CI uses 24, checked locally on 26). No environment variables, backend, database or AI.

Stack: Next.js (App Router, `output: "export"`), TypeScript, Tailwind CSS v4. No other runtime dependencies. Hosting: a Cloudflare Worker with static assets (`wrangler.jsonc`; `cloudflare/worker.js` only gzips HTML; headers in `public/_headers`).

## Architecture

![The visitor gets a static page from Next.js; in the browser the Health Score and SIP forecast components call money.ts](docs/architecture.svg)

The page is static. The two interactive parts run in the browser, and their inputs are never sent anywhere.

![Sequence: a slider change updates the HealthCheck state, money.ts returns a score and next step, and the page shows and announces it](docs/health-score.svg)

```
src/app/          pages (/, /about, /privacy, not-found), layout, sitemap, robots, styles, icon
src/components/   HealthCheck, Forecast, Slider, Nav, Footer, Prose
src/lib/          money.ts (score, SIP, rupees), pages.ts (the page list), tests
e2e/              Playwright tests
docs/             diagrams
```

## The idea

Fermor's promise is "understand, act, grow". The current homepage explains that across ten feature sections. I wanted the page to *do* it instead.

- **The hero is the product.** A working Financial Health Score sits next to the headline. Four sliders and one choice, no signup, and you get a score plus one concrete next step, aimed at your weakest area. A finance homepage earns trust faster by being useful in thirty seconds than by describing features.
- **Three chapters, one per verb.** *Understand* (a sample month and net worth), *Act* (calculators framed as the questions people actually ask, with fixed example answers), *Grow* (a SIP forecast you can play with, including a yearly step-up).
- **Then trust, before the ask.** A dark band that says plainly why Fermor is free and what happens to your numbers, a short FAQ, then the app CTA.

Seven sections instead of ten. Anything that didn't serve a first-time visitor's "what is this and is it for me" was cut.

## Who it's for

Salaried people in India, roughly 22–35, managing their first SIPs, EMIs and tax-regime choices. That's why the copy uses EPF, PPF, CIBIL and old-vs-new regime rather than generic fintech language, and why every amount is formatted the Indian way (₹1,50,000, ₹23.2 L, ₹1.4 Cr).

## Design decisions

- **Editorial, not dashboard.** Warm paper background, near-black ink, one deep green accent and a saffron for "needs attention". Newsreader (serif) for headlines, IBM Plex Sans for UI, tabular figures everywhere money appears.
- **Deliberately avoided:** gradient blobs, glassmorphism, icon-in-a-circle feature grids, stock illustrations. The only visuals are real data: bars, a breakdown, a chart.
- **Charts are hand-written SVG.** Two small charts didn't justify a charting library.
- **Sample data is labelled as sample data.**

## Health Score logic

`src/lib/money.ts`. Four pillars, 25 points each, using common rules of thumb (not advice):

| Pillar | Full marks at |
|---|---|
| Saving | 20% of take-home invested |
| Debt | EMIs ≤ 20% of take-home (zero at 50%) |
| Safety net | 6 months of spending in reach |
| Insurance | Health + term cover |

The lowest-scoring pillar becomes "your next step" (ties go to saving, then debt, then safety net), with a rupee amount where one makes sense. Within half a point of full marks, no step is shown. EMIs plus investments are capped at take-home, and spending is floored at 10% of income so the safety-net maths stays honest.

## Accessibility and responsiveness

Native range inputs, radios and `<details>`, so keyboard and screen readers work out of the box. Visible focus rings, a skip link, live score announcement, `prefers-reduced-motion` respected. Checked at 375px, 390px, 768px and 1440px with no horizontal scroll.

## Not built (on purpose)

Auth, real account linking, individual calculator pages and an app. Those are the product, not the homepage. The page says so ("Demo: there is no app or sign-up here") instead of showing store buttons that go nowhere.

## Limitations

- Only the Health Score and the SIP forecast calculate anything. The calculator list shows fixed worked examples and is not clickable.
- Colours and fonts are this concept's own (Newsreader + IBM Plex Sans, deep green on warm paper), not fermor.in's (Inter + Poppins, mint/deep green).
