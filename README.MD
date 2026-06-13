# Radarly

Radarly is an AI-assisted opportunity discovery PWA. It automatically imports opportunities from configured trusted sources, deterministically ranks them against lightweight user profiles, and optionally uses Gemini for concise match explanations and source structuring.

## Included

- Landing, onboarding, automatic recommendation dashboard, browse, detail, saved, profile, notifications, about, and privacy pages
- Deterministic 0-100 fit scoring with reasons, gaps, badges, and deadline warnings
- Trusted-source RSS, Atom, public API, and controlled single-page HTML ingestion
- Source management, run controls, validation, deduplication, and ingestion logs
- Strong-match and saved-deadline in-app notifications with read state
- Browser push-subscription storage and provider-ready delivery boundary
- Complete URL-persisted filters, 12-item pagination, confirmations, toasts, and inline profile validation
- Protected fallback manual creation, JSON import error reporting, and AI text extraction
- Prisma/Supabase PostgreSQL schema, 30 transparent demo opportunities, PWA fallback, and focused tests

## Local Development

Prerequisites: Node.js 20+, a Supabase PostgreSQL database, and optionally Gemini and VAPID keys.

```bash
npm install
cp .env.example .env
npx prisma generate
npx prisma migrate dev --name init
npm run seed:opportunities
npm run dev
```

On Windows PowerShell, use `Copy-Item .env.example .env`. Open `http://localhost:3000`.

## Environment Variables

```env
DATABASE_URL=""
GEMINI_API_KEY=""
ADMIN_SECRET="change-this-secret"
CRON_SECRET=""
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_VAPID_PUBLIC_KEY=""
VAPID_PRIVATE_KEY=""
VAPID_EMAIL=""
```

`DATABASE_URL`, `GEMINI_API_KEY`, `ADMIN_SECRET`, `CRON_SECRET`, and `VAPID_PRIVATE_KEY` must remain server-side. Generate `CRON_SECRET` as a random value of at least 16 characters. Gemini is optional: match explanations fall back to deterministic guidance and feed ingestion falls back to deterministic normalization.

## Supabase

1. Create a Supabase project.
2. Add its PostgreSQL connection string to `DATABASE_URL`. Use the recommended pooler connection for serverless production.
3. Run `npx prisma migrate dev --name init` locally.
4. Run `npm run seed:opportunities` if demo opportunities are wanted.
5. Apply committed production migrations from trusted CI or a local machine with `npx prisma migrate deploy`.

## Automatic Ingestion

1. Unlock `/admin/opportunities` using `ADMIN_SECRET`.
2. Open `/admin/ingestion`.
3. Add an explicitly trusted source with its type, URL, category/region focus, interval, and notes.
4. Run one source or all enabled sources and review counts/errors in ingestion history.

Supported source types are RSS/Atom feeds, common JSON API collections, configured single HTML pages, sitemaps/feed-like XML, and manual imports. Controlled HTML ingestion fetches only the configured page. It never recursively or broadly crawls websites.

For a trusted local or CI run:

```bash
npm run ingest:opportunities
```

Vercel Cron is configured in `vercel.json` to run ingestion daily at `06:00 UTC`. Add `CRON_SECRET` to the Vercel project; Vercel automatically sends it as the bearer authorization header.

For an additional manual scheduled call:

```bash
curl -X POST https://YOUR_SITE/api/ingestion/run \
  -H "Authorization: Bearer YOUR_ADMIN_SECRET"
```

The protected run also creates deadline alerts.

## Notifications

- Every newly imported opportunity is automatically scored against profiles.
- Scores of 80 or higher create duplicate-safe in-app strong-match alerts.
- Saved, non-applied opportunities closing within seven days create duplicate-safe deadline alerts.
- The header bell shows unread alerts; `/notifications` provides history and read controls.
- `Enable Alerts` requests permission only for an existing profile and stores the subscription when VAPID values exist.
- Actual push delivery is deployment-specific and intentionally isolated in `lib/notifications/push.ts`.

## Validation and Deduplication

Normalized opportunities are Zod-validated before becoming visible. Invalid items are rejected and logged. Deduplication checks normalized title/organization plus source and application URLs. Manual JSON import reports imported, failed, and duplicate counts; detailed entry errors appear in ingestion history.

## Vercel Deployment

1. Push the repository to GitHub.
2. Create the Supabase project and apply migrations with `npx prisma migrate deploy`.
3. Import the GitHub repository into Vercel. Vercel detects Next.js automatically.
4. Add all environment variables in Vercel Project Settings for Production and Preview as appropriate.
5. Set `NEXT_PUBLIC_APP_URL` to the production Vercel URL or custom domain.
6. Keep the default install command and use `npm run build` as the build command.
7. Deploy. The committed `vercel.json` creates the daily ingestion cron job automatically.
8. Seed intentionally from a trusted local or CI environment if demo data is desired.

Do not run Prisma migrations from the Vercel build command. Apply production migrations separately with `npx prisma migrate deploy` before or immediately after deployment.

## Verification

```bash
npm run test
npm run lint
npm run build
```

Manual path: onboarding, automatic dashboard recommendations, all browse filters and pagination, detail explanation, save/status/remove, notification read state, source creation, ingestion run, history/error review, JSON import, Gemini fallback, and offline fallback.

## Architecture

Next.js App Router server components read through Prisma. Client components are limited to interaction-heavy filters, forms, notifications, and match panels. Server actions validate writes, resolve HTTP-only profile/admin cookies, write through Prisma, and revalidate affected routes. Numeric scores never come from Gemini.

The ingestion service fetches only configured sources, extracts raw items, normalizes them deterministically or with Gemini, validates them, detects duplicates, saves valid records, logs results, and checks for new strong matches. Public opportunities are restricted to validated visible records.

## Known Limitations

- Lightweight cookie identity is unsuitable for shared devices or multi-device accounts.
- Full push delivery requires connecting a Web Push provider to the included subscription architecture.
- Source adapters cover common formats; unusual APIs need dedicated adapters.
- The service worker provides a safe offline fallback, not offline live database access.
- French labels are prepared but the complete UI remains English-first.

## Future Improvements

Real authentication, email delivery, provider-backed push delivery, calendar reminders, dedicated official-source adapters, newsletter parsing, document review, CV analysis, full French UI, and admin analytics.
