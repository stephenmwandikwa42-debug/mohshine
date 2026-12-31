# Moh-Shine Cleaners, Movers & Fumigation

TanStack Start (React) site, hosted on Vercel with a Supabase database.

## Development

```sh
bun install
cp .env.example .env   # fill in the values
bun run dev
```

## Database

Migrations are in `supabase/migrations`. The `drizzle` folder is history from the
original Lovable project and is not used to change this database.

## Environment variables

See `.env.example`. `SUPABASE_SERVICE_ROLE_KEY` is a server-only secret: bookings,
orders and service requests fail without it.

## Website editor

Admins sign in at `/admin` to change page text and photos, products and contact details.

- Edits are stored in `site_content`; uploads go to the `site-media` bucket. Only accounts with
  the `admin` role in `user_roles` can change them (enforced by database policies).
- In code, wrap visible text with `tx("...")` from `useText()`, use `<Img>` for photos in
  `src/assets`, and `useSite()` for contact details, so they stay editable.
- Edits are keyed by the original text, so rewording a default in the code drops its edit.
