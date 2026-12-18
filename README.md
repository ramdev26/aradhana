# Aradhana

Sri Lankan digital wedding invitation platform — create, customise, publish, and share beautiful invitations with built-in RSVP.

**Brand:** Aradhana  
**Currency:** LKR · **Timezone:** Asia/Colombo · **Locales:** English (Sinhala/Tamil-ready)

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS + shadcn/ui
- Supabase (Auth, Postgres, Storage, RLS)
- React Hook Form + Zod
- PayHere-ready payments (never fakes success)
- Vercel-ready

## Getting started

```bash
npm install
cp .env.example .env.local
# Fill Supabase keys, then:
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Supabase setup

1. Create a Supabase project **or** link Supabase via the Vercel Marketplace.
2. Copy URL, anon key, and service role key into `.env.local` (see mapping below for Marketplace names).
3. Run SQL migrations in `supabase/migrations/` (in order) via the Supabase SQL editor or CLI.
4. In the Supabase dashboard → Authentication → URL configuration, set:
   - **Site URL:** `https://aradhana-eta.vercel.app` (or your custom domain)
   - **Redirect URLs:** `https://aradhana-eta.vercel.app/auth/callback` and `http://localhost:3000/auth/callback`
5. (Optional) Promote an admin:

```sql
update public.profiles set role = 'admin' where id = '<user-uuid>';
```

Without Supabase credentials, the marketing site, demo invite preview, and UI shell still load — auth and DB-backed flows require configuration.

### Vercel Marketplace env mapping

When Supabase is linked through the Vercel Marketplace, variables use a `STORAGE_` prefix. The app accepts **either** standard names **or** Marketplace names (standard names win when both are set):

| App expects | Marketplace fallback |
|-------------|----------------------|
| `NEXT_PUBLIC_SUPABASE_URL` | `NEXT_PUBLIC_STORAGE_SUPABASE_URL` or `STORAGE_SUPABASE_URL` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `NEXT_PUBLIC_STORAGE_SUPABASE_ANON_KEY` or `STORAGE_SUPABASE_ANON_KEY` |
| `SUPABASE_SERVICE_ROLE_KEY` | `STORAGE_SUPABASE_SERVICE_ROLE_KEY` |

Also set **`NEXT_PUBLIC_APP_URL`** on Vercel to `https://aradhana-eta.vercel.app` (or your custom domain). If unset, the app falls back to `https://$VERCEL_URL` on Vercel, then `http://localhost:3000` locally.

## Scripts

| Command         | Description        |
|-----------------|--------------------|
| `npm run dev`   | Development server |
| `npm run build` | Production build   |
| `npm run start` | Run production     |
| `npm run lint`  | ESLint             |

## Product areas

- **Marketing** — Home, Explore Designs, How It Works, Pricing, FAQ
- **Auth** — Register, login, password reset, OAuth callback
- **Dashboard** — Wedding projects overview
- **Wizard** — Guided 8-step invitation creation with autosave
- **Public invite** — `/invite/[slug]` with OG metadata, countdown, RSVP
- **Admin** — Role-protected overview (users, templates, plans)
- **Payments** — PayHere checkout + webhook (pending until credentials exist)

## Environment

See `.env.example` for required and optional variables.

## Design

Ivory `#FAF8F3`, champagne gold `#C6A66B`, soft beige `#EDE5D9`, charcoal `#292725`, sage `#87947B`. Serif headings (Cormorant Garamond) + Source Sans 3 body.
