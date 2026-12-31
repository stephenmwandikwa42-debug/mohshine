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
