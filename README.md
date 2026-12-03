# HIREX UNIVERSE

**ONE UNIVERSE. INFINITE ADVENTURES.**

HIREX UNIVERSE is a bilingual (Persian/English) game-discovery website with a searchable catalog, genre filters, locally saved favorites, color themes, installable-web-app support, a small browser Game Lab, and an original browser-playable 3D maze experience.

## Current features

- Responsive catalog sourced from `app/games.ts`.
- Catalog totals and related headings are calculated from the actual catalog length, rather than a manually typed number.
- Persian and English interface.
- Search, genre filtering, and favorites saved in the current browser.
- Six visual themes, including a light theme.
- PWA installation support where the browser supports it.
- Browser mini-game area and a separate 3D maze game.
- A game-submission form that currently exports a local JSON draft.

## Important limitations

This repository is currently deployed as a static GitHub Pages site. The following features are **not** backed by a production database or server yet:

- Accounts and profiles are not a complete online authentication system. Browser-stored profile data is local to that browser.
- Favorites are stored in local browser storage and do not sync between devices.
- The upload panel exports submission metadata as a JSON draft; it does not upload game files to a server or provide moderation storage.
- Catalog scores are editorial/demo values, not verified ratings from real users.
- There is no live multi-user leaderboard or complete admin dashboard.
- Some catalog categories have curated cover images; other cards use generated CSS poster treatments. Do not assume every card has an official game cover.
- The catalog size is whatever is currently present in `app/games.ts`; the UI reads that count dynamically. It is not a claim that the site already contains 500 or 1,000 games.

Real online accounts, cross-device saves, file uploads, moderation, and multi-user leaderboards require a configured backend, database, and file storage. GitHub Pages alone cannot provide those services.

## Project structure

- `app/page.tsx` — main website UI and client-side interactions.
- `app/games.ts` — catalog entries, genres, and cover mappings.
- `app/GameLab.tsx` — browser mini-game area.
- `app/UploadPanel.tsx` — local JSON submission-draft exporter.
- `public/` — static assets, icons, and install metadata.
- `db/` and `worker/` — backend-related scaffolding; these do not mean a production database is already configured.

## Development

The project uses the Vinext/Vite toolchain and the repository's lockfile.

Typical commands in the configured Linux development environment:

```bash
npm run install:ci
npm run dev
npm run build
npm test
```

The repository's install/build helper scripts are designed for the hosted Linux environment and may not work unchanged on native Windows.

## Deployment

The public site is hosted through the repository's GitHub Pages workflow. Changes merged into the deployment branch are published when the workflow completes successfully. Check the repository's **Actions** tab for the latest deployment result.

## Contributing

Keep descriptions, artwork, categories, and outbound links accurate. Prefer original or properly licensed assets. Test the Persian and English layouts, keyboard navigation, mobile layout, and all outbound links before merging changes.
