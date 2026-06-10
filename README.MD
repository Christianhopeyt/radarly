# Radarly

Radarly is an AI-assisted opportunity discovery PWA. It deterministically ranks scholarships, internships, grants, hackathons, fellowships, certifications, and remote opportunities against a lightweight user profile, then optionally uses Gemini to explain the match.

## What Is Included

- Landing, onboarding, dashboard, browse, detail, saved, profile, about, and privacy pages
- Deterministic 0-100 fit scoring with reasons, gaps, badges, and deadline warnings
- Optional server-only Gemini explanations with a deterministic fallback
- Cookie-based lightweight profile identity, without complex authentication
- Saved opportunity notes and application statuses
- Protected admin manual creation, validated JSON import, and AI-assisted text extraction
- Prisma schema for Supabase PostgreSQL and 30 transparent demo opportunities
- Installable PWA metadata, service worker, responsive UI, tests, and Netlify configuration

## Local Development

Prerequisites: Node.js 20+, a Supabase PostgreSQL database, and optionally a Gemini API key.

```bash
npm install
cp .env.example .env
npx prisma generate
npx prisma migrate dev --name init
npm run seed:opportunities
npm run dev
```

On Windows PowerShell, use `Copy-Item .env.example .env` instead of `cp`.

Open `http://localhost:3000`. The app still works without `GEMINI_API_KEY`; match explanations use the deterministic fallback and admin AI extraction displays a clear unavailable message.

## Environment Variables

```env
DATABASE_URL=""
GEMINI_API_KEY=""
ADMIN_SECRET="change-this-secret"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

- `DATABASE_URL`: Supabase PostgreSQL connection string used only on the server.
- `GEMINI_API_KEY`: optional server-only key for match explanations and admin extraction.
- `ADMIN_SECRET`: unlocks `/admin/opportunities` for four hours in an HTTP-only cookie.
- `NEXT_PUBLIC_APP_URL`: local URL or deployed Netlify URL.

Never commit real secrets.

## Supabase Setup

1. Create a Supabase project.
2. Copy its PostgreSQL connection string into `DATABASE_URL`. Use the pooler connection recommended by Supabase for serverless production.
3. Run `npx prisma migrate dev --name init` locally against a development database.
4. Run `npm run seed:opportunities`.
5. Add the production connection string to Netlify.

For a production database, commit generated Prisma migrations and apply them from a trusted local machine or CI using:

```bash
npx prisma migrate deploy
```

## Netlify Deployment

1. Push the repository to GitHub.
2. Create the Supabase project and apply migrations with `npx prisma migrate deploy`.
3. Connect the GitHub repository to Netlify.
4. Add `DATABASE_URL`, `GEMINI_API_KEY`, `ADMIN_SECRET`, and `NEXT_PUBLIC_APP_URL` in Netlify environment variables.
5. Set the build command to `npm run build`; `netlify.toml` already sets `.next` and Node.js 20.
6. Deploy.
7. Seed production intentionally with `npm run seed:opportunities` from a trusted environment if demo data is desired.

## Verification

```bash
npm run test
npm run lint
npm run build
```

Manual test path: landing → onboarding → dashboard → browse → opportunity detail → check match → save → saved status/notes → profile update. Admin testing: unlock `/admin/opportunities`, create an item, import valid JSON, and verify the AI parser fallback without a Gemini key.

## Architecture

Next.js App Router server components read through Prisma. Interactive filters, forms, and match panels are small client components. Server actions validate writes with Zod, resolve the current profile or admin session from HTTP-only cookies, write through Prisma, and revalidate affected routes. Numeric scores are always deterministic; Gemini only produces bounded structured guidance.

## Known MVP Limitations

- Lightweight cookie identity is not suitable for shared devices or multi-device accounts.
- Opportunity sources require manual review; there is no automated source ingestion.
- French labels are prepared in `lib/i18n` but the full UI is English-first.
- The basic service worker provides an app shell, not full offline database behavior.
- Invalid server-action submissions currently surface through the route error boundary rather than inline field errors.

## Version 2 Ideas

Real authentication, email alerts, push notifications, calendar reminders, official API/RSS ingestion, newsletter parsing, document review, CV analysis, motivation-letter assistance, full French UI, admin analytics, institutional partnerships, and optional paid plans.
