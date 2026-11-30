# Ritik Portfolio


## Four-world theme system

The portfolio has four presentation worlds sharing the same content and routes:

- `atelier` — professional warm editorial default
- `grand-line` — nautical adventure-inspired palette
- `shinobi` — warm ink and terracotta palette
- `hunter` — sage and forest palette

The selected world is stored in `localStorage` under `portfolio-world`. The header's World Select control changes `document.documentElement.dataset.world`; all theme tokens are defined in `app/globals.css`.

The section-aware companion is implemented in `components/CharacterStage.tsx`. Its current CSS-built chibi is a lightweight placeholder for the commissioned/original transparent character artwork and scene illustrations. Replace the placeholder with optimized assets under `public/characters/` when the final artwork is ready.

Recruiter View switches to Atelier and scrolls to the About section. It does not create a separate route or alter project data.

### Verification

Run `npm install`, `npm run build`, and test all four worlds at desktop and mobile widths before deploying. Set `GITHUB_USERNAME`, optional server-side `GITHUB_TOKEN`, and `NEXT_PUBLIC_SITE_URL` in the Vercel project environment settings.
