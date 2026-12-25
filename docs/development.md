# Development guide

This is a homepage concept built as a frontend assignment. It is not affiliated with Fermor. Tests, security, offline behaviour and accessibility. [Back to the README](../README.md)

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
CodeQL and secret scanning are on. Report problems through [GitHub security advisories](../SECURITY.md).

## Offline

Once a page has loaded, the Health Score, the forecast and the help box keep working without a connection: they
run in the browser and fetch nothing. There is no service worker, so a reload while offline shows the browser's
offline page. Nothing on the site needs a server to answer.

## Accessibility

Native range inputs, radios and `<details>`, so keyboard and screen readers work. Visible focus rings, a skip link,
live score announcement, `prefers-reduced-motion` respected. axe finds no serious or critical issues on any page
(CI, 9 profiles), and no page scrolls sideways from 320 px to 2560 px or at 200% zoom.
