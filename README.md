# victorcano.dev

Personal portfolio. Astro 7 + MDX, static output, zero client-side framework.

## Run

```bash
npm install
npm run dev        # http://localhost:4321  (Astro 7 daemonises: see below)
npm run check      # astro check — types across .astro, .ts and .mdx
npm run build      # astro check && astro build -> ./dist
npm run preview    # serve ./dist locally
```

Astro 7 runs the dev server in the background. `npm run dev` returns immediately;
use `npx astro dev status`, `npx astro dev logs` and `npx astro dev stop`.

## Structure

```
src/
  data/site.ts           ← identity: email, profiles, location. Edit here, not in components.
  data/trace.ts          ← the career timeline (edit dates here)
  content/work/*.mdx     ← case studies
  content/writing/*.mdx  ← notes
  styles/global.css      ← design tokens, all colours live here (light + dark)
  layouts/Base.astro     ← head: canonical, Open Graph, fonts, structured data
  components/Waterfall.astro  ← the signature element
  pages/rss.xml.ts       ← feed for /writing
public/
  og.png                 ← 2400×1260 social card
  favicon.svg
```

## Adding a project

1. Drop an `.mdx` file in `src/content/work/`. The frontmatter schema is enforced in
   `src/content.config.ts` — the build fails loudly if a field is missing.
2. Add a matching span to `src/data/trace.ts` so it appears on the homepage timeline.
   Set `href` to link the bar to the case study.

## Design notes

- **Colour** — every colour is a token in `:root` in `global.css`, overridden once in a
  `prefers-color-scheme: dark` block. Nothing downstream hardcodes a colour, so dark mode
  is a single edit.
- **Type** — the three families are self-hosted at build time via Astro's font pipeline
  (`fonts` in `astro.config.mjs`). No request to Google, and the generated fallbacks carry
  `size-adjust`, so there is no layout shift when they swap in.
- **The timeline** — `NOW` in `trace.ts` is derived from the clock at build time, and the
  domain always stays ahead of it. Rebuilding advances the `now` marker; nothing to update
  by hand.
- **The tooltips** — each span's note is real text in the DOM, shown as a tooltip on hover
  or focus and as permanent copy on touch, where there is no hover to rely on.

## Regenerating the social card

`public/og.png` is a static file rendered once from an HTML template with headless Chrome
(no build-time dependency). To change it, edit the template and re-run:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless --disable-gpu --hide-scrollbars \
  --force-device-scale-factor=2 --window-size=1200,630 \
  --virtual-time-budget=8000 \
  --screenshot=public/og.png og.html
```

If the dimensions change, update `og:image:width` / `og:image:height` in `Base.astro`.

## Deploy

Static output, so anything works. On your own VPS:

```bash
npm run build && rsync -avz --delete dist/ user@host:/var/www/victorcano.dev/
```

## Before going live

- [ ] **Add the LinkedIn URL** in `src/data/site.ts`. It is an empty string right now, and
      empty profiles are skipped rather than rendered as a dead link.
- [ ] Confirm the GitHub URL in `src/data/site.ts` points at the right account.
- [ ] Verify the dates in `src/data/trace.ts`; they are approximate.
- [ ] `src/pages/about.astro` says "Twelve years in" and "first paid work at 16", while the
      timeline starts in 2013 at thirteen. Pick one story.
