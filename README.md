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

1. Create a Supabase project.
2. Copy URL, anon key, and service role key into `.env.local`.
3. Run SQL migrations in `supabase/migrations/` (in order) via the Supabase SQL editor or CLI.
4. (Optional) Promote an admin:

```sql
update public.profiles set role = 'admin' where id = '<user-uuid>';
```

Without Supabase credentials, the marketing site, demo invite preview, and UI shell still load — auth and DB-backed flows require configuration.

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
