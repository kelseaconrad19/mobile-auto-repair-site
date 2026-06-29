# Mobile Auto Repair Site

Phase 1 website and admin intake system for a mobile auto maintenance and light repair business serving Searcy and Beebe, Arkansas.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Shadcn-style local UI primitives
- Supabase Auth, Postgres, and Storage

## Local Setup

1. Copy `.env.example` to `.env.local`.
2. Fill in Supabase project values.
3. Run `npm install`.
4. Run `npm run dev`.

## Supabase

Run the migration in `supabase/migrations/001_phase_1_schema.sql` before using the quote form or admin dashboard.

Phase 1 deliberately excludes AI, scheduling automation, VIN decoding, parts lookup, payments, and deposits.
