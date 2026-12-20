# Audit, December 2026

Live: https://fermor.nikshith.cv. Assignment project, not affiliated with Fermor.

Evidence below was measured on 20 Dec 2026 against the deploy of commit `134f57f`. The commit that adds this file
changes docs only (nothing in `out/`).

## What changed

- **Real pages.** `/`, `/about`, `/privacy`, from one list in `src/lib/pages.ts` with a title and description each.
  Static export (`output: "export"`) served by a Cloudflare Worker with static assets. Deep links and refresh work.
- **Real 404.** Any other path (including `/admin`, `/login`, `/api/x`, `/missing.js`) gets `404.html` with status
  404 (`not_found_handling: "404-page"`). No admin page, no login, no accounts, no stored passwords.
- **sitemap.xml + robots.txt** generated from the same page list.
- **Honest UI.** Removed the App Store / Google Play buttons (they linked to `#app`), the footer links that all went
  to `#top` (Articles, Contact, Terms, Disclosures) and the calculator rows that looked clickable but linked to
  themselves. The app band now says "Demo: there is no app or sign-up here, and nothing you enter is sent or
  stored" and links to fermor.in. "Get the app" became "Try the score". There were no forms.
- **Footer line on every page:** "Assignment project, not affiliated with Fermor".
- **Security headers** (`public/_headers`): CSP (`default-src 'self'`, no third-party origins, `frame-ancestors
  'none'`), HSTS, nosniff, Referrer-Policy, Permissions-Policy. `npm audit`: 0 vulnerabilities. No secrets in the
  repo, its history or the bundle (searched for key patterns; the only hit was the string "mask-type").
- **Performance.** HTML compressed, CSS inlined, Newsreader self-hosted as a subset (below).
- **Tests and CI.** `src/lib/routes.test.ts` (page list = `src/app` pages = built HTML files with matching title and
  description = sitemap; Worker config has 404 handling; with `LIVE_URL`, the live site answers 200/404 and serves
  the same sitemap), `src/lib/contrast.test.ts` (AA for every text/background pair used), Playwright e2e
  (`e2e/site.spec.ts`, desktop + Pixel 7, `@playwright/test` 1.66.0, retries 0, against `wrangler dev` so 404 status
  is real). CI on main runs audit, lint, build, type check, unit tests and e2e. Dependabot targets main.

## Brand

Colours and fonts are the repo's existing ones (Newsreader + IBM Plex Sans; ink `#15191A` on paper `#F5F2EA`, accent
`#1D5A45`), not the Ledger theme. Every pair passes AA without changing any shade (`npm test`, contrast tests).

Note: these are this concept's own choices. fermor.in itself uses Inter + Poppins with `#75FB90`, `#1A3530`,
`#22B455` and `#101214` (read from its HTML on 20 Dec 2026). Switching to those is a design change for the owner to
decide.

Images and logos: the repo contains no images from fermor.in. The only image is `src/app/icon.svg`, a plain "F" on
`#1D5A45` written in the repo (not Fermor's logo). Diagrams in `docs/` are the author's own.

Fonts: Newsreader (SIL OFL 1.1, licence in `src/fonts/OFL.txt`, no reserved font name) is self-hosted as a subset:
Google Fonts' `text=` subset of the characters the site uses, normal instanced to weights 400-600 and italic to 400
with fontTools. About 38 KB instead of about 185 KB. The optical-size axis was dropped, so large headlines use the
default (16 pt) design: a small visual change. IBM Plex Sans comes from `next/font/google` unchanged.

## Hosting

- `wrangler.jsonc`: Worker `nikshith-fermor`, custom domain `fermor.nikshith.cv`, plus a route
  `fermor.nikshith.cv/*`: without it the zone's wildcard route `*.nikshith.cv/*` served the portfolio on this
  hostname (checked: the first deploy returned the portfolio's title).
- `cloudflare/worker.js` gzips HTML. Reason: the zone injects Cloudflare Web Analytics into HTML, which the CSP
  blocks with a console error. `Cache-Control: no-transform` stops the injection but also stops Cloudflare
  compressing the HTML (home page 172 KB uncompressed, Performance 85-86), so the Worker compresses it.
- Deploy: `npm run deploy` (build + `wrangler deploy --message "commit <sha>"`).

## Evidence (live, 20 Dec 2026)

Status codes (`curl`): `/` 200, `/about` 200, `/privacy` 200, `/sitemap.xml` 200, `/robots.txt` 200, `/about/` 307
to `/about`; `/admin` 404, `/login` 404, `/api/x` 404, `/missing.js` 404, `/no-such-page` 404, `/about/x` 404.
`npm run check:live`: 5 pass, 0 fail.

Lighthouse 12.8.2, mobile (`--form-factor=mobile`, default simulated throttling):

| Page | Performance | Accessibility | SEO | FCP | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| `/` | 93 | 100 | 100 | 1.5 s | 3.1 s | 30 ms | 0 |
| `/about` | 94 | 100 | 100 | 1.5 s | 3.0 s | 40 ms | 0.001 |

The first deploy in this audit (before the font, compression and inline-CSS changes) scored 83 (home) and 85 (about).

Browser check (Playwright, desktop 1440 px and Pixel 7): headings in Newsreader, body in IBM Plex Sans, background
`rgb(245, 242, 234)`, footer line present on every page. Console errors: none on `/`, `/about`, `/privacy`; on
`/no-such-page` only the expected "404 (Not Found)" for the document.

Screenshots: `~/code/nikshith/_audit/screenshots/fermor/` (local build) and `.../fermor/live/`.

## Limits

- Only the Health Score and the SIP forecast calculate. The calculator list is fixed worked examples.
- Lighthouse scores vary by a few points between runs (seen: 92-93 home, 93-94 about on the final build).
- LCP is about 3 s on simulated slow 4G. The largest remaining download is Next.js's ~150 KB of JavaScript (requested
  before the headline paints, so Lighthouse's simulation counts it); not measured separately. A non-Next rewrite could go lower; not worth it for this page.
- Copy in the "Why it's free" band describes the real Fermor's business model as the assignment imagined it; it is
  not verified against Fermor.
