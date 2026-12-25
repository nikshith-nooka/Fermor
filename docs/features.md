# Features and screenshots

This is a homepage concept built as a frontend assignment. It is not affiliated with Fermor. Every feature, what runs behind it, and screenshots. [Back to the README](../README.md)

<p align="center"><img src="banner.svg" alt="Fermor homepage concept: know where your money stands, then make the next move" width="100%"></p>

## Features

| Feature | Where | How it works |
|---|---|---|
| Financial Health Score | `/` hero | `src/lib/money.ts`: four pillars, 25 points each (table below) |
| SIP forecast | `/#grow` | `sipSeries()` in `money.ts`, hand-written SVG chart |
| Calculator answers | `/#tools` | Fixed worked examples (not clickable) |
| Sample month and net worth | `/#understand` | Sample data, labelled as such |
| Questions about this site | `/about` | Keyword search (BM25) over written answers, `src/lib/help.ts` |
| Real 404 | any other path | `404.html` with status 404 (`not_found_handling`) |

## Screenshots

| Desktop | Mobile (Pixel 7) |
|---|---|
| ![Homepage on a 1440 px screen](screenshots/home-desktop.png) | ![Homepage on a phone](screenshots/home-mobile.png) |
| ![Help box on /about answering "Do you store my data?"](screenshots/help-desktop.png) | ![Help box on a phone](screenshots/help-mobile.png) |

The site has one light theme (warm paper, deep green); it does not switch with the system dark setting, so there are
no dark screenshots.

## Diagrams

![The visitor gets a static page from Next.js; in the browser the Health Score and SIP forecast components call money.ts](architecture.svg)

![Sequence: a slider change updates the HealthCheck state, money.ts returns a score and next step, and the page shows and announces it](health-score.svg)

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
