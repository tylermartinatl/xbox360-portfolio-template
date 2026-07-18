# Xbox 360 Portfolio Template

A portfolio website styled as the Xbox 360 Metro dashboard — boot screen, tile grid, hover effects, controller legend, sounds, and an achievement easter egg. Fork it, edit two files, and it's yours.

![Stack](https://img.shields.io/badge/Next.js-14-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Tailwind](https://img.shields.io/badge/TailwindCSS-3-38bdf8)

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
```

## Make it yours (5 minutes)

**1. `lib/config.ts`** — your name, email, LinkedIn, gamerscore, and the "about" modal text. Every personal string on the site lives here.

**2. `data/projects.ts`** — the nine tiles. Each tile either opens a modal (`description` + `tags`) or links out (`href` + `external: true`). Comments in the file explain the grid layout and every option.

That's the whole required setup. Everything below is optional polish.

## Optional polish

**Tile images** — drop images in `public/projects/` and reference them per tile via `image: "/projects/whatever.jpg"`. Tiles without an image show their variant color (green / gray / dark). ~424×300px or larger, roughly 1.4:1, crops best.

**Avatar** — save your photo as `public/avatar.png`. Until then a placeholder icon shows.

**Sounds** — the code looks for these files in `public/sounds/` and stays silent if they're missing (no errors):

| File | Plays when |
| --- | --- |
| `welcome.mp3` | The boot screen is dismissed |
| `select-a.mp3` | Anything is clicked |
| `select-b.mp3` | A tile is hovered |
| `dashboard-music.mp3` | Loops (with fades) under the dashboard |
| `achievement-unlocked.mp3` | The easter egg fires |

No audio ships with this repo — original Xbox sounds are copyrighted. Add your own, or hunt down free-license equivalents.

**Achievement toast** — drawn in CSS (`components/AchievementToast.tsx`), so it works with zero assets. Edit the title/detail strings there, or replace it with your own artwork.

## The easter egg

Clicking **Ⓐ Select** in the footer legend (or pressing the A key) pops an achievement toast and permanently bumps the header gamerscore (persisted in localStorage). **Ⓨ Eject** (or the Y key) powers the dashboard back down to the boot screen.

## Deploy

Push to GitHub, then import the repo at [vercel.com](https://vercel.com) — zero config, free tier. Every push auto-deploys.

## Structure

- `lib/config.ts` — all personal content
- `data/projects.ts` — tile content and layout assignments
- `app/globals.css` — grid template areas, background gradient + ambient drift, shine effect
- `components/` — Navbar, DashboardGrid, Tile (base), FeaturedTile, SmallTile, ProjectModal, Footer, BootScreen, SoundEffects, AchievementToast, SearchRail, ControllerHint

## Design notes

- Tile hover: centered `scale(1.035)`, 220ms ease-out cubic, raised z-index — neighbors never move
- Grid: named template areas with tablet/mobile rearrangements that keep the dashboard feel
- Respects `prefers-reduced-motion`; tiles are keyboard-navigable with visible focus states
- Typeface: Segoe UI stack (the Metro font) with system fallbacks

## License

MIT — do whatever you like with the code. The Xbox 360 dashboard design language belongs to Microsoft; this is a fan homage. Ship it with your own images and audio.
