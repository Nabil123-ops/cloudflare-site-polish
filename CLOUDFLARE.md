# Deploying to Cloudflare

This app is TanStack Start built with Nitro's Cloudflare preset (already configured in vite.config.ts).

1. In Cloudflare dashboard → Workers & Pages → Create → connect this Git repo.
2. Build command: `bun install && bun run build`
3. Deploy command: `npx wrangler deploy` (uses the generated `.output/server/wrangler.json`)
4. Environment variables (build + runtime): `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, `VITE_SUPABASE_PROJECT_ID` (copy from `.env`).
