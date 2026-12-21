# Security

## Reporting a problem

Please report security issues privately through GitHub security advisories:
https://github.com/nikshith-nooka/Fermor/security/advisories/new

Do not open a public issue for a vulnerability. You should get a reply within a week.

## Scope

This is a static site (an assignment homepage concept, not affiliated with Fermor). It has no accounts, no backend,
no database and no cookies; the calculators run in the browser and send nothing. The site at
https://fermor.nikshith.cv and the code in this repository are in scope.

## What is in place

- Headers (`public/_headers`): a Content-Security-Policy with no `unsafe-inline` for scripts (inline scripts are
  allowed by hash, `scripts/csp-hashes.mjs`), `frame-ancestors 'none'`, HSTS, nosniff, Referrer-Policy,
  Permissions-Policy, COOP/COEP/CORP.
- Dependabot (npm and GitHub Actions), Dependabot alerts, CodeQL default setup and secret scanning with push protection.
- CI runs `npm audit --audit-level=high` on every push.
