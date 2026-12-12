# VELORA — Nazriya API Integration Guide

**Date:** 2026-12-12  
**Provider:** `https://nazriya.cv`  
**Runtime:** Cloudflare Workers + D1  
**Status:** Based on the API documentation supplied by the project owner. The API key and live response have not yet been tested.

## Authentication
Nazriya accepts `x-api-key: YOUR_KEY` or a `key` query parameter. VELORA uses the header from the Worker only. Never put the key in browser JavaScript, HTML, Git commits, screenshots, or public docs.

Set the provider key with `npx wrangler secret put NAZRIYA_API_KEY`. Set a separate admin refresh secret with `npx wrangler secret put REFRESH_SECRET`. The latter is sent only in the `x-refresh-token` header to `POST /api/admin/refresh`.

## Provider endpoints

| Provider endpoint | Required query | Purpose | VELORA route |
|---|---|---|---|
| `/api/search` | `q` | Search songs | `GET /api/search?q=...` |
| `/api/audio` | `q` | Resolve playable audio URL | `GET /api/audio?q=...` |
| `/api/video` | `q` | Resolve playable video URL | `GET /api/video?q=...` |
| `/api/trending` | `n` | Trending catalogue | Scheduled refresh |

All endpoints use GET. Expected payloads include `success: true`; search/trending return a results array, audio returns `audio`, video returns `video`. The provider warns actual field names may vary.

## Trending Top 100 flow
1. Cloudflare Cron runs daily at 03:00 UTC (`0 3 * * *`).
2. Worker requests `GET https://nazriya.cv/api/trending?n=100` with the server-side key.
3. Worker normalizes at most 100 returned records.
4. D1 stores metadata in `trending_tracks` using `DB.batch()`.
5. Home requests `GET /api/trending?limit=100`; it reads D1 and does not call Nazriya again.
6. Play requests a fresh URL via `GET /api/audio?q=...`. Media URLs are not stored because they may expire.

**Verification required:** The supplied docs list `/api/trending?n=` but do not state the maximum value. Verify that the live endpoint returns 100 records. If fewer are returned, VELORA displays only the actual number.

## D1 schema
- `trending_tracks`: provider ID, title, artist, duration, thumbnail, source URL, position, update time.
- `refresh_state`: last refresh time, stored count, last error.

No API key or audio/video URL is stored in D1.

## Worker routes

| Method | Route | Purpose |
|---|---|---|
| GET | `/api/health` | Worker/DB health |
| GET | `/api/trending?limit=100` | Cached chart |
| POST | `/api/admin/refresh` | Manual refresh; requires `x-refresh-token` |
| GET | `/api/search?q=...` | Search proxy |
| GET | `/api/audio?q=...` | Fresh audio resolver |
| GET | `/api/video?q=...` | Fresh video resolver |

## Quota notes
Dashboard values supplied: audio 500, video 25, search 500, valid 30 days, 30 requests/minute. A daily trending refresh should use one request/day if trending is counted in the search-family allowance. Avoid video prefetching.

## Deployment commands
```bash
npm install
npx wrangler d1 migrations apply velora-db --remote
npx wrangler secret put NAZRIYA_API_KEY
npx wrangler secret put REFRESH_SECRET
npx wrangler deploy
```

First refresh:
```bash
curl -X POST https://YOUR-WORKER.workers.dev/api/admin/refresh -H 'x-refresh-token: YOUR_REFRESH_SECRET'
```

Verify:
```bash
curl https://YOUR-WORKER.workers.dev/api/health
curl https://YOUR-WORKER.workers.dev/api/trending?limit=100
```

## Known limits
- API key and live Nazriya responses not yet tested.
- Confirm max trending count, actual response field names, and stable IDs.
- Confirm playback against the provider media host; CORS/range behavior belongs to that host.
- Starter UI only; accounts, playlists, favorites and per-user history are not included in this first release.
