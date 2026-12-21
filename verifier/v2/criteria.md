# Verifier v2 — acceptance criteria

Created: 2026-12-21. Baseline: `9082d0e`. Replaces v1, whose gates 1–4 and 6–9 carry over below.

## Gates (must all pass)

1. `npm ci` — exit 0 on Node 22.12.0 (npm 10) and on current Node (npm 11)
2. `npm run typecheck`, `npm run lint` (warnings fail), `npm run format:check` — exit 0
3. `npm run build` and `npm run build:pages` — exit 0
4. `npm test` — all pass
5. `npm run weight` after `build:pages` — exit 0: first visit ≤ 1,640,000 bytes, reduced motion ≤ 700,000, whole site ≤ 9,900,000, no page or console errors
6. Home page head: title, description, canonical, Open Graph and Twitter tags, theme-color, favicon
7. 404 page head: its own title, `noindex`, no canonical link, no Open Graph tags
8. A11y: skip link to #main; decorative hero video aria-hidden; spec table headers with scope; hero film and serial ticker respect prefers-reduced-motion
9. Browser smoke (`scripts/browser-smoke.mjs`): page renders, no console errors

The deploy workflow runs gates 1 (Node 22.12.0 only), 2, 4, 5, the `build:pages` half of 3, and the `noindex` and canonical checks of 7.

## Baseline (2026-12-21)

- Gate 1: FAIL on npm 10 — `Missing: lru-cache@11.6.4 from lock file`
- Gate 5: 1,677,557 / 741,730 / 9,966,472 bytes. Now 1,607,769 / 671,942 / 9,821,368
- Gate 7: FAIL — home title and canonical link, no `noindex`
