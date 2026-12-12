# VELORA — Nazriya API Integration Guide

**Date:** 2026-12-12  
**Provider:** `https://nazriya.cv`  
**Cloudflare Worker:** https://velora-music-api.fieldjournal.workers.dev  
**D1 database:** `velora-db` (APAC)  
**Status:** Worker and database deployed. Nazriya key is not configured yet; live API tests and first Top 100 refresh are pending.

## Authentication
Nazriya accepts `x-api-key: YOUR_KEY` or `key` query. VELORA uses the header from the Worker only. Never place the key in browser JS, HTML, Git commits or public docs. Add it with `npx wrangler secret put NAZRIYA_API_KEY`. Add a separate `REFRESH_SECRET` to protect manual refresh.

## Provider endpoints
| Provider endpoint | Required query | Purpose | VELORA route |
|---|---|---|---|
| `/api/search` | `q` | Search songs | `GET /api/search?q=...` |
| `/api/audio` | `q` | Resolve audio URL | `GET /api/audio?q=...` |
| `/api/video` | `q` | Resolve video URL | `GET /api/video?q=...` |
| `/api/trending` | `n` | Trending catalogue | Daily Cron refresh |

## Top 100 data flow
1. Cloudflare Cron runs daily at 03:00 UTC (`0 3 * * *`).
2. Worker requests `/api/trending?n=100`.
3. At most 100 returned records are normalized and stored in D1.
4. Home reads `GET /api/trending?limit=100` from D1.
5. Play resolves a fresh URL through `GET /api/audio?q=...`; media URLs are not stored because they may expire.

The supplied docs do not state the maximum `n`. Confirm the live response count. VELORA never fabricates missing tracks.

## Worker routes
- `GET /` — VELORA home page
- `GET /api/health` — health check
- `GET /api/trending?limit=100` — cached chart
- `POST /api/admin/refresh` — manual refresh, protected by `x-refresh-token`
- `GET /api/search?q=...`, `/api/audio?q=...`, `/api/video?q=...` — provider proxies

## D1 schema
`trending_tracks` stores provider ID, title, artist, duration, thumbnail, source URL, position and update time. `refresh_state` stores last refresh time, count and last error. API keys and playable URLs are not stored.

## Quotas supplied by dashboard
Audio 500, Video 25, Search 500, 30 days, 30 requests/minute. Avoid video prefetching. A daily trending refresh is expected to use one request if the provider counts it under Search quota.

## Pending setup
1. Add `NAZRIYA_API_KEY` and `REFRESH_SECRET` to Worker Secrets.
2. Trigger the first refresh with `POST https://velora-music-api.fieldjournal.workers.dev/api/admin/refresh` and header `x-refresh-token`.
3. Verify `/api/trending?limit=100`, actual field names, and playable audio in a browser.

## Limitations
The API key has not been received/configured, so live provider integration is not yet verified. The first release is a starter home/search/player, not the full account, playlist, favorites and history platform.
