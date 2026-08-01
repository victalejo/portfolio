# victalejo.dev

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

`public/og.png` is a static file rendered once from `tools/og-card.html` with headless
Chrome — deliberately not a build-time dependency. To change it, edit that template and
re-run:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless --disable-gpu --hide-scrollbars \
  --force-device-scale-factor=2 --window-size=1200,630 \
  --virtual-time-budget=8000 \
  --screenshot=public/og.png tools/og-card.html
```

The card prints the domain in its footer, so a domain change means regenerating it —
editing `site` in `astro.config.mjs` is not enough. If the output dimensions change,
update `og:image:width` / `og:image:height` in `Base.astro` to match.

## Deploy

Live at https://victalejo.dev, on the `dev` box (`ssh dev`), behind the Traefik that
already fronts the other services there. `deploy/` holds everything that setup needs:

| file | role |
|---|---|
| `deploy/compose.traefik.yml` | nginx container, joins `traefik-public`, routes the apex and 301s `www` |
| `deploy/nginx.conf` | static serving, URL resolution, cache headers |

The build is a **read-only bind mount**, not baked into an image. A redeploy is therefore
just an rsync — no image build, no container restart, no downtime:

```bash
npm run build
rsync -az --delete dist/ dev:/home/victalejo/portfolio/dist/
```

First-time setup, or after editing anything in `deploy/`:

```bash
scp deploy/compose.traefik.yml deploy/nginx.conf dev:/home/victalejo/portfolio/
ssh dev 'cd portfolio && docker compose -f compose.traefik.yml up -d'
```

Notes:

- **TLS is automatic.** Traefik resolves certificates through Let's Encrypt over an HTTP
  challenge, which needs the domain's A record pointing at the host and port 80 reachable.
  Both are already true; nothing to renew by hand.
- **Caching is split.** `/_astro/*` is content-hashed, so it is served `immutable` for a
  year. HTML is served `no-cache`, otherwise a deploy would stay invisible behind caches.
- **That host runs other people's production.** It is called `dev` in `~/.ssh/config`, but
  ~39 containers live there. Scope any `--delete` to `/home/victalejo/portfolio/`.

## Before going live

- [ ] Verify the dates in `src/data/trace.ts`; they are approximate.
- [ ] `src/pages/about.astro` says "Twelve years in" and "first paid work at 16", while the
      timeline starts in 2013 at thirteen. Pick one story.
