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
npm run format     # prettier --write
```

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

## Concept

| Mark          | Meaning                   |
| ------------- | ------------------------- |
| Three Stripes | adidas brand identity     |
| 三            | Kanji for three           |
| 三三三        | 333 limited leather units |
| 祝融          | Zhu Rong — fire sovereign |

Not an official adidas or Fear of God product page — editorial concept exploration.
