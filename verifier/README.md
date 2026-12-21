# Verifier index (append-only)

## v1 — 2026-07-30

- File: `v1/criteria.md`
- Measures: typecheck, eslint (0 warnings), prettier, production build, video weight (≤10MB), SEO/OG/favicon head tags, a11y (skip link, decorative video hidden, th scope, reduced-motion ticker, sr-only serial text), package name, headless browser smoke with zero console errors.
- Baseline: 1 lint warning, 25 unformatted files, 33MB hero video, missing SEO/a11y items. All fixed and re-verified same day; final run: all gates PASS locally (see `runs/`). Binary video swap delivered out-of-band (MCP push is text-only).

## v2 — 2026-12-21

- File: `v2/criteria.md`
- Measures: everything in v1 that still applies, plus install on the oldest and current Node, script tests, a measured page-weight budget, and the 404 page's metadata.
- Baseline: `npm ci` failed on Node 22, the 404 page carried the home page's title and canonical link, and the first visit weighed 1,678 kB.
