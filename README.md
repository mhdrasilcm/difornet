# DiforNet

Studio site for DiforNet (Palakkad, Kerala): wedding invitation sites, birthday sites, gift sites, game development, websites and apps.

Next.js 16 static export, Tailwind v4, self-hosted fonts (Unbounded + Inter via Fontsource), no animation libraries.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to ./out (Cloudflare Pages)
```

## Scroll effects

| Effect | File |
| --- | --- |
| Hyperspace tunnel (canvas, speeds up with scroll) | `components/Warp.tsx`, `components/Dive.tsx` |
| Cylinder scroll (3D drum) | `components/Cylinder.tsx` |
| Genie scroll + iris clip-path | `components/Genie.tsx` |
| Clip-path reveal | `components/Reveal.tsx` + `[data-clip]` in `app/globals.css` |

All effects share one `requestAnimationFrame` loop (`lib/frame.ts`) and switch to plain layouts when the visitor prefers reduced motion.

## Content

Services, celebration cards, process steps, works and FAQ all live in `lib/data.ts`.

## Env (`.env.local`)

See `.env.local.example`: Web3Forms key, optional WhatsApp number (shows a chat button), project URLs.
