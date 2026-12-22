# adidas Kami Kage × Fear of God

Editorial concept site for the **Kami Kage** collaboration — Three Stripes · 三 · 祝融 · 三三三 leather set with matching randoseru.

## Stack

- React 19 + TanStack Start / Router
- Tailwind CSS v4
- Vite 8 · Nitro (Vercel preset)

## Develop

Requires Node.js >= 22.12.

```bash
npm install
npm run dev        # http://localhost:8080
npm run build
npm run typecheck
npm run lint
npm run format     # prettier --write (format:check only reports)
npm test           # script tests; needs `npx playwright install chromium`
npm run weight     # weight budget of the last build:pages; same browser
```

`lru-cache` is listed in `devDependencies` only to keep the lockfile valid for
both npm 10 (Node 22) and npm 11 (Node 24). The deploy workflow installs with
Node 22.12.0, the oldest version allowed.

Quality gates live in `verifier/` (acceptance criteria + timestamped run logs).

## Deploy (Vercel)

1. Import this repository in [Vercel](https://vercel.com/new)
2. Framework preset is detected via Nitro `vercel` output
3. Build command: `npm run build`
4. Deploy

Live: https://kami-kage-fear-of-god.vercel.app/

## Deploy (GitHub Pages)

Pushes to `main` run `.github/workflows/deploy-pages.yml`, which SSR-snapshots
the site into static files and publishes the `gh-pages` branch.

- Site: https://veigapunk.github.io/kami-kage-fear-of-god/
- Source branch: `gh-pages` (root)
- The build ships a `vercel.json` that turns Vercel off for `gh-pages`, which
  holds built files only
- Manual re-run: Actions → **Deploy to GitHub Pages** → **Run workflow**

## Media and fonts

- `public/media/<name>.jpg` is the fallback; `<name>-<width>.avif` are the sizes
  listed in `src/components/Picture.tsx`. Regenerate the AVIFs when a JPEG changes.
- `hero.webm` (AV1) and `hero.mp4` are lighter, silent encodes of `runway.mp4` for
  the hero background. The Runway section plays the full-quality files.
- Fonts live in `src/assets/fonts` (SIL OFL 1.1). The Noto Serif JP file holds only
  一二三四影火祝融鞄鞋, so a new brand glyph needs a new subset.

## Page weight

First visit to the GitHub Pages build at 1280×800, before scrolling. Uncompressed
bytes, measured with `node scripts/measure-weight.mjs --json`:

| Build                      | First visit | Reduced motion (no hero film) | Whole site |
| -------------------------- | ----------- | ----------------------------- | ---------- |
| `90af25c`, before the diet | 3,722 kB    | 3,722 kB                      | 7,235 kB   |
| `9082d0e`, after the diet  | 1,678 kB    | 742 kB                        | 9,966 kB   |
| now                        | 1,608 kB    | 672 kB                        | 9,821 kB   |

A first visit is 57% lighter than before the diet, or 82% with reduced motion. The
diet commit (`9e467c9`) says 78%; measured this way it was 55%. The whole site grew
because each picture now ships in several sizes.

`npm run weight` fails when a build exceeds the budget at the top of
`scripts/measure-weight.mjs`, and the deploy workflow runs it before publishing.

## Concept

| Mark          | Meaning                   |
| ------------- | ------------------------- |
| Three Stripes | adidas brand identity     |
| 三            | Kanji for three           |
| 三三三        | 333 limited leather units |
| 祝融          | Zhu Rong — fire sovereign |

Not an official adidas or Fear of God product page — editorial concept exploration.
