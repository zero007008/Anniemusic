# VELORA Music

Cloudflare Workers + D1 music discovery starter using Nazriya.

## Features
- Trending Top 100 stored in D1 and served from cache
- Daily Cron refresh at 03:00 UTC
- Search, audio and video proxy routes
- Nazriya key stays in Worker Secrets
- Responsive web UI in `public/`

## Deploy
1. Install dependencies: `npm install`
2. Apply migration: `npx wrangler d1 migrations apply velora-db --remote`
3. Add secrets: `npx wrangler secret put NAZRIYA_API_KEY` and `npx wrangler secret put REFRESH_SECRET`
4. Deploy: `npx wrangler deploy`
5. POST `/api/admin/refresh` with `x-refresh-token` to populate the first chart.

See `docs/NAZRIYA-INTEGRATION.md`. The provider's live `/api/trending?n=100` response and maximum are not verified yet; only actual returned tracks are stored.
