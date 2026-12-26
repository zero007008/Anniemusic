# VELORA — Christmas Edition

VELORA is a Cloudflare Workers + D1 music player powered by the Nazriya API.

## Christmas Edition

- Christmas Top 100 curated catalogue, stored in D1 and served from `GET /api/trending?limit=100`.
- Premium evergreen, burgundy and champagne-gold Christmas interface.
- Animated snowfall, festive lights, responsive layout and floating player.
- Search, saved search results, direct audio streaming and video proxy routes.
- Favorites saved in the browser.
- Daily scheduled chart refresh keeps the Christmas Top 100 in place.
- Nazriya API credentials remain in Worker Secrets.

## Architecture

- Worker: `src/worker.js`
- Curated songs: `src/christmas-tracks.js`
- Static homepage mirror: `public/index.html`
- D1 database: `velora-db`
- Worker service: `velora-music-api`
- API base: https://velora-music-api.fieldjournal.workers.dev

## API routes

- `GET /` — Christmas Edition homepage
- `GET /api/health` — service health
- `GET /api/trending?limit=100` — Christmas chart from D1
- `GET /api/search?q=...` — Nazriya search; results are persisted in D1
- `GET /api/search/saved?limit=...` — saved search results
- `GET /api/audio?q=...` — audio streaming proxy
- `GET /api/video?q=...` — video resolver
- `POST /api/admin/refresh` — protected Christmas chart reseed using `x-refresh-token`

## Deploy

1. Install dependencies: `npm install`
2. Apply the existing D1 migration: `npx wrangler d1 migrations apply velora-db --remote`
3. Set `NAZRIYA_API_KEY` and `REFRESH_SECRET` as Worker secrets.
4. Deploy with `npx wrangler deploy`.

The live Worker and D1 chart were verified on 2026-12-26. The Trending endpoint returned 100 Christmas records. Nazriya search was tested successfully with a Christmas query; individual audio availability depends on provider results for each recording.
