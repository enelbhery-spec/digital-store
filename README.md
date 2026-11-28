# Digital Store (Next.js + Supabase + Gumroad)

Bilingual (Arabic RTL / English LTR) store for digital products.
Products are added by hand in Supabase. Payment and file delivery happen on Gumroad.
Sales are recorded in the `orders` table through Gumroad Ping.

## Setup

1. `npm install`
2. Create a Supabase project, open SQL Editor, and run `supabase/schema.sql`.
3. Copy `.env.example` to `.env.local` and fill in the values.
4. `npm run dev` then open http://localhost:3000

## Adding a product

Supabase > Table Editor > `products` > Insert row. Fill both Arabic and English titles.
`price_cents` is in cents (1900 = $19.00). `gumroad_permalink` is the last part of the Gumroad link
(`https://you.gumroad.com/l/starter-kit` -> `starter-kit`). Set `is_active` to false to hide a product.

## Gumroad Ping

Gumroad > Settings > Advanced > Ping endpoint:

    https://YOUR-DOMAIN/api/gumroad/webhook?secret=YOUR_GUMROAD_WEBHOOK_SECRET

Ping only reaches a public URL, so while developing locally use a tunnel (ngrok, cloudflared).

## Deploy

Push to GitHub, import into Vercel, and add the same environment variables.
