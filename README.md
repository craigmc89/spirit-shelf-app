# My Spirit Shelf

Craig's spirits log + cocktail matcher. Dark underground cocktail-bar design, phone & iPad responsive.
Preloaded with the 47 bottles listed 16 Dec 2026 plus known whiskies; fresh/mixer ingredients count as always available.

## Deploy on Vercel (same pattern as wine-cellar-app)
1. Import this repo in Vercel (framework: Next.js, root: ./).
2. Storage → create/connect a Postgres database (Neon, London) to this project for all environments — this sets POSTGRES_URL. Without it the app still works per-device (localStorage) and /api/state returns 503.
3. Settings → Environment Variables: set `SPIRIT_APP_PASSWORD` (or reuse `WINE_APP_PASSWORD` value under that name). Redeploy after setting env vars.
4. Optional second project for iPad pointing at the same repo + same database, like wine-cellar-app-ipad. The layout is responsive, so one project also works on both.

Sync: whole-shelf JSONB snapshot in Postgres table `spirit_state` (row `main`), merge-on-load, stale-write 409 guard — same approach as the wine cellar.

Photo add: attach a bottle photo when adding (stored downscaled in the snapshot). Name search suggests known bottles. Full label OCR like the wine app is a follow-up.
