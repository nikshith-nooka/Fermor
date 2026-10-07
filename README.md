# Fermor — homepage

A new homepage for [Fermor](https://fermor.in), built for the frontend assignment.

**Live:** _add Vercel URL_

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm test        # money maths (Node's built-in test runner)
npm run build
```

Stack: Next.js (App Router), TypeScript, Tailwind CSS v4. No other runtime dependencies.

## The idea

Fermor's promise is "understand, act, grow". The current homepage explains that across ten feature sections. I wanted the page to *do* it instead.

- **The hero is the product.** A working Financial Health Score sits next to the headline. Four sliders and one choice, no signup, and you get a score plus one concrete next step, aimed at your weakest area. A finance homepage earns trust faster by being useful in thirty seconds than by describing features.
- **Three chapters, one per verb.** *Understand* (a sample month and net worth), *Act* (calculators framed as the questions people actually ask), *Grow* (a SIP forecast you can play with, including a yearly step-up).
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

Native range inputs, radios and `<details>`, so keyboard and screen readers work out of the box. Visible focus rings, a skip link, live score announcement, `prefers-reduced-motion` respected. Checked at 375px, 768px and 1440px with no horizontal scroll.

## Not built (on purpose)

Auth, real account linking, individual calculator pages and real app-store links. Those are the product, not the homepage. Links that would lead there are placeholders.
