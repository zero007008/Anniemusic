# VELORA — Nazriya API and Christmas Edition

**Updated:** 2026-12-26  
**Worker:** https://velora-music-api.fieldjournal.workers.dev  
**D1:** `velora-db`  
**Source:** https://github.com/zero007008/Anniemusic/tree/velora-initial-build

## Christmas chart

The Home chart is now a curated Christmas Top 100. The catalogue lives in `src/christmas-tracks.js` and is seeded into D1 table `trending_tracks`. The Worker records the chart version in `refresh_state.last_error` as an internal version marker, along with the refresh timestamp and track count.

- `GET /api/trending?limit=100` returns the persisted chart.
- The first chart request seeds the 100 records when the chart version is not current.
- The daily Cron refresh reseeds the same Christmas catalogue, not the provider's general trending list.
- `POST /api/admin/refresh` reseeds the chart and requires `x-refresh-token`.

The chart contains titles and artists, not pre-resolved audio URLs. Each play request resolves the recording through the audio proxy so expiring media URLs are not stored.

## Nazriya integration

The Worker keeps the API key server-side in the `NAZRIYA_API_KEY` secret binding. Never put it in browser JavaScript, HTML, Git commits or public documentation.

Routes:
- `GET /api/search?q=...` — searches songs and saves the returned records in D1.
- `GET /api/search/saved?limit=...` — reads saved search results.
- `GET /api/audio?q=...` — resolves and streams audio through the Worker.
- `GET /api/video?q=...` — video resolver.

A Christmas search for “All I Want for Christmas Is You Mariah Carey” returned five provider results on 2026-12-26. Individual audio availability is provider-dependent and has not been exhaustively tested across all 100 tracks.

## D1 tables

- `trending_tracks` — curated chart title, artist, ordering and timestamps.
- `refresh_state` — chart refresh timestamp, count and version marker.
- `search_results` — persisted provider search results.

## Quotas and safety

The provider's previously documented limits are 30 requests/minute. Avoid prefetching audio or video URLs. The app resolves audio only when the user selects a track. Keep `NAZRIYA_API_KEY` and `REFRESH_SECRET` in Worker Secrets only.

## Deployment verification

On 2026-12-26:
- Cloudflare Worker content deployment succeeded.
- Homepage returned the title “VELORA — Christmas Edition”.
- `GET /api/trending?limit=100` returned 100 records with source `christmas-2026`.
- `GET /api/health` returned a successful response with the D1 binding present.
- Nazriya search returned five results for the Mariah Carey Christmas query.
