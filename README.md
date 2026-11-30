# palak.dev — Portfolio of Palak Rukhaya

Next.js 16 (App Router, Cache Components) · TypeScript strict · Tailwind CSS v4 · Framer Motion · Lucide.

```bash
pnpm dev      # http://localhost:3000
pnpm lint
pnpm build
```

## Structure
- `src/data/portfolio.ts` — **all content** (typed). Edit copy here only.
- `src/components/sections/*` — page sections (navbar, hero, skills, experience, projects, education, contact, footer).
- `src/components/ui/*` — primitives (button variants, reveal, magnetic, spotlight card, copy button, theme toggle, scroll progress).
- `src/app/api/contact/route.ts` — contact endpoint stub (Web-standard APIs only).

## Environment
| Var | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata / OG / sitemap (default `https://palak.dev`). |
| `CONTACT_WEBHOOK_URL` | Optional. Contact form POSTs JSON here. If unset, the form falls back to a pre-filled `mailto:`. |

## Deploying to Cloudflare Workers
```bash
pnpm add -D @opennextjs/cloudflare wrangler
# add open-next.config.ts + wrangler.jsonc per the OpenNext Cloudflare docs, then:
pnpm exec opennextjs-cloudflare build && pnpm exec opennextjs-cloudflare deploy
```
No `runtime` exports, no Node-only APIs, and no `next/image` optimisation are used, so pages and the API route run on the Workers runtime.
