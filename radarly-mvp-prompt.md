# Radarly MVP Build Prompt

## Role

You are a senior full-stack engineer, product architect, UI/UX designer, AI integration specialist, and deployment engineer.

Build a production-quality MVP for a Progressive Web App called **Radarly**.

## Project Overview

**Radarly** is an AI-powered Progressive Web App that helps students, young professionals, freelancers, early-career workers, and builders discover opportunities that match their profile.

The app should help users find:

* Scholarships
* Internships
* Hackathons
* Grants
* Competitions
* Fellowships
* Certifications
* Remote jobs
* Startup programs
* Youth programs
* Training programs

The MVP must focus only on the core free functionality.

Do **not** build subscriptions, paid plans, billing, premium gates, Stripe, PayPal, or pricing systems.

The goal of this MVP is to validate this idea:

> Can a user create a profile and receive useful ranked AI-assisted opportunity matches with clear explanations?

Radarly should feel like an intelligent opportunity radar that helps users find the best opportunities before they miss them.

---

# Product Positioning

Brand name: **Radarly**

Main product message:

> Find the opportunities you are most likely to match.

Subheadline:

> Radarly uses AI to match your profile with scholarships, internships, grants, hackathons, competitions, fellowships, certifications, and remote opportunities.

The product should not feel like a generic job board.

It should feel like a modern AI assistant for opportunity discovery.

---

# Very Important Rules

* Do not create subscriptions.
* Do not create paid plans.
* Do not add Stripe.
* Do not add PayPal.
* Do not add billing.
* Do not add premium gates.
* Do not add pricing pages.
* Do not add complex authentication unless needed for the MVP.
* Do not build advanced scraping yet.
* Do not create fake claims.
* Do not claim guaranteed acceptance.
* Use “match score” or “fit score”.
* Do not use “acceptance probability”.
* The app must be realistic, usable, and testable.
* Focus on the core user flow first.
* Build clean, maintainable code.
* Avoid overengineering.

---

# Deployment Target

The app will be deployed on **Netlify**.

Build the project with Netlify deployment in mind from the beginning.

Important Netlify requirements:

* The app must work with Next.js on Netlify.
* Use a deployment-friendly architecture.
* Avoid Node.js features that do not work well in serverless environments.
* Do not rely on local file storage in production.
* Do not rely on SQLite in production.
* Use Supabase PostgreSQL as the production database.
* Use environment variables for all secrets.
* Gemini API calls must happen server-side only.
* Never expose private API keys to the frontend.
* The app must build successfully with `npm run build`.
* Add clear Netlify deployment instructions.

Create or update the project so it can be deployed on Netlify with environment variables configured from the Netlify dashboard.

Required production environment variables:

```env
DATABASE_URL=""
GEMINI_API_KEY=""
ADMIN_SECRET="change-this-secret"
NEXT_PUBLIC_APP_URL=""
```

For local development, the app may use Supabase PostgreSQL directly through `DATABASE_URL`.

Do not commit real environment variables.

Create a `.env.example` file only.

Also add a `netlify.toml` file if needed.

Suggested `netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = ".next"

[build.environment]
  NODE_VERSION = "20"
```

If the project needs special Netlify Next.js configuration, add it properly and document it.

At the end, provide clear Netlify deployment steps:

1. Push the project to GitHub.
2. Connect the GitHub repository to Netlify.
3. Add environment variables in Netlify.
4. Add the Supabase PostgreSQL `DATABASE_URL`.
5. Add the Gemini API key.
6. Set the build command to `npm run build`.
7. Deploy.
8. Run or explain Prisma migrations for Supabase.

---

# Tech Stack

Use this stack unless the existing project already uses a closely compatible setup.

## Frontend

* Next.js 15 with App Router
* TypeScript
* Tailwind CSS
* shadcn/ui if available
* Lucide React icons
* Framer Motion for subtle animations only
* Responsive mobile-first layout
* PWA support

## Backend

* Next.js API routes or server actions
* Server-side validation
* Prisma ORM
* Supabase PostgreSQL as the production database
* Environment variables for secrets

## Database

Use **Prisma ORM** with **Supabase PostgreSQL**.

The Prisma schema must be ready for PostgreSQL.

Use `DATABASE_URL` from the environment variables.

Do not use SQLite in production.

The database should support:

* User profiles
* Opportunities
* Saved opportunities
* Match results if needed
* Admin-created opportunities

## AI

Use:

* Google Gemini API
* Package: `@google/generative-ai`
* Recommended model for MVP: Gemini Flash or another free/low-cost Gemini model

Rules:

* All Gemini calls must happen server-side only.
* Never expose `GEMINI_API_KEY` to the frontend.
* Add fallback behavior if no Gemini API key is configured.
* Gemini should not be responsible for the numeric match score.
* Gemini should only generate explanations, possible gaps, next steps, checklists, and structured opportunity parsing for admin use.

## PWA

Add:

* `manifest.json`
* Installable app metadata
* App icons placeholders if real icons are not available
* Basic service worker or Next.js-compatible PWA setup
* Mobile-first responsive UI
* Proper metadata for social sharing

---

# Main User Flow

The MVP must support this complete flow:

1. User visits landing page.
2. User clicks “Start Free”.
3. User creates a profile.
4. User is redirected to dashboard.
5. Dashboard shows top matched opportunities.
6. User browses opportunities.
7. User opens an opportunity detail page.
8. User clicks “Check my match”.
9. App calculates deterministic match score.
10. Gemini generates a match explanation if configured.
11. If Gemini is not configured, fallback explanation is shown.
12. User saves an opportunity.
13. User views saved opportunities.
14. User can update their profile.
15. Admin can add/import opportunities.

---

# MVP Pages

Create these pages:

* `/`
* `/onboarding`
* `/dashboard`
* `/opportunities`
* `/opportunities/[id]`
* `/saved`
* `/profile`
* `/admin/opportunities`
* `/about`
* `/privacy`

---

# 1. Landing Page

Create a modern landing page for **Radarly**.

The landing page should include:

## Hero Section

Headline:

> Find the opportunities you are most likely to match.

Subheadline:

> Radarly uses AI to match your profile with scholarships, internships, grants, hackathons, competitions, fellowships, certifications, and remote opportunities.

CTA buttons:

* Start Free
* Browse Opportunities

## How It Works Section

Show 3 steps:

1. Create your profile
2. Add your goals and skills
3. Get ranked opportunities

## Feature Cards

Create feature cards for:

* AI match scoring
* Deadline awareness
* Personalized explanations
* Save opportunities
* Bilingual-ready experience
* Admin import for new opportunities

## Trust Section

Add a short trust/disclaimer section:

* Radarly does not guarantee acceptance.
* Users must verify deadlines and eligibility from official sources.
* AI suggestions may be imperfect.

## Footer

Footer links:

* About
* Privacy
* Opportunities
* Start Free

Do not mention subscriptions or pricing.

---

# 2. User Profile Creation

Create a simple onboarding/profile form.

No complex authentication is required for the MVP.

Use a lightweight saved profile flow.

If authentication is not implemented, use a simple profile system based on email and local session/cookie.

The profile form should collect:

* Full name
* Email
* Country
* City
* Education level
* Field of study
* Skills
* Interests
* Preferred opportunity categories
* Preferred countries or regions
* Career goals
* Availability type
* Preferred language

Availability type options:

* Remote
* Local
* International
* Hybrid

Preferred language options:

* English
* French

Preferred opportunity categories:

* Scholarships
* Internships
* Hackathons
* Grants
* Competitions
* Fellowships
* Certifications
* Remote jobs
* Startup programs
* Training programs

After profile creation:

* Save the profile in Supabase PostgreSQL through Prisma.
* Store a lightweight reference to the profile in a cookie or local session.
* Redirect the user to `/dashboard`.

---

# 3. Database Models

Create Prisma models for the MVP.

The schema should be PostgreSQL-compatible.

Suggested models:

## UserProfile

Fields:

* id
* fullName
* email
* country
* city
* educationLevel
* fieldOfStudy
* skills
* interests
* preferredCategories
* preferredRegions
* careerGoals
* availabilityType
* preferredLanguage
* createdAt
* updatedAt

For arrays, use a Prisma/PostgreSQL-compatible approach.

If Prisma scalar lists are used, make sure they work with PostgreSQL.

## Opportunity

Fields:

* id
* title
* organization
* category
* country
* region
* opportunityType
* deadline
* description
* eligibility
* benefits
* applicationUrl
* sourceName
* sourceUrl
* language
* tags
* createdAt
* updatedAt

## SavedOpportunity

Fields:

* id
* userProfileId
* opportunityId
* matchScore
* notes
* status
* createdAt
* updatedAt

Status options:

* Saved
* Preparing
* Applied
* Not eligible

Relationships:

* UserProfile has many SavedOpportunity
* Opportunity has many SavedOpportunity

Optional:

## MatchResult

Only add this if useful.

Fields:

* id
* userProfileId
* opportunityId
* score
* matchedFactors
* weakFactors
* warnings
* aiSummary
* aiExplanationJson
* createdAt

Do not overbuild this if it is unnecessary.

---

# 4. Opportunity Seed Data

Seed the database with at least **30 realistic sample opportunities**.

Important:

* Demo opportunities must look realistic but should not pretend to be real if the source is not verified.
* If real source URLs are not provided, set `sourceName` to `Demo Data`.
* Do not mislead users.
* Add a visible label for demo opportunities if needed.

Include categories:

* Scholarships
* Internships
* Hackathons
* Grants
* Competitions
* Fellowships
* Certifications
* Remote jobs
* Startup programs
* Training programs

Include areas:

* Cybersecurity
* Software engineering
* Artificial intelligence
* Data science
* Entrepreneurship
* Design
* Business
* Education
* Health
* Climate
* Youth leadership

Include geography diversity:

* Cameroon
* Africa
* Remote
* Global
* Europe
* Canada
* United States
* Asia

Create:

* `/data/opportunities.seed.json`
* A seed script
* An npm command:

```bash
npm run seed:opportunities
```

Also make sure Prisma seed or a custom script works clearly.

---

# 5. Browse Opportunities Page

Create `/opportunities`.

The page should allow users to search and filter opportunities.

Filters:

* Category
* Country
* Region
* Remote / Local / International / Hybrid
* Deadline status
* Keyword search
* Tag / field

Each opportunity card should show:

* Title
* Organization
* Category
* Deadline
* Country or region
* Tags
* Short description
* Source label
* Button to view details

Add empty states:

* No opportunities found
* Try removing filters
* Reset filters button

Add loading states and error states.

---

# 6. Opportunity Detail Page

Create `/opportunities/[id]`.

The detail page should show:

* Full title
* Organization
* Category
* Country
* Region
* Opportunity type
* Deadline
* Description
* Eligibility
* Benefits
* Application link
* Source name
* Source URL
* Tags
* Similar opportunities
* Button: Check my match
* Button: Save opportunity

When the user clicks **Check my match**:

* Load the saved user profile.
* Calculate deterministic match score.
* Generate AI explanation if Gemini is configured.
* Show fallback explanation if Gemini is unavailable.
* Show disclaimer.

If no user profile exists:

* Ask the user to create a profile first.
* Link to `/onboarding`.

---

# 7. Match Scoring System

Build a hybrid matching system.

The numeric match score must come from deterministic app logic.

Gemini must not directly decide the numeric score.

Create a utility function:

```ts
calculateMatchScore(userProfile, opportunity)
```

It should return:

```ts
{
  score: number,
  matchedFactors: string[],
  weakFactors: string[],
  warnings: string[]
}
```

Suggested scoring logic:

* Category match: 15 points
* Skill/tag overlap: up to 25 points
* Field of study match: 15 points
* Region/country preference match: 10 points
* Opportunity type match: 10 points
* Education level compatibility: 10 points
* Career goal keyword overlap: 10 points
* Deadline still open: 5 points

Total score should be 0 to 100.

Match badge logic:

* 80 to 100: Strong match
* 60 to 79: Good match
* 40 to 59: Moderate match
* Below 40: Low match

Deadline warning logic:

* If deadline has passed, show “Deadline passed”
* If deadline is within 7 days, show “Deadline soon”
* If deadline is within 30 days, show “Apply soon”

Important:

* Do not call the match score an acceptance probability.
* Do not guarantee success.
* Show clear reasons why the match score was given.

---

# 8. Gemini Match Explanation

Create a server-side AI function:

```ts
generateMatchExplanation(userProfile, opportunity, scoreData)
```

Use Gemini to generate structured JSON:

```json
{
  "summary": "",
  "whyItMatches": [],
  "possibleGaps": [],
  "nextSteps": [],
  "applicationChecklist": []
}
```

The Gemini prompt must explicitly say:

* Use only the provided user profile and opportunity data.
* Do not invent requirements.
* Do not invent deadlines.
* Do not invent benefits.
* Do not guarantee acceptance.
* Give practical next steps.
* Keep the response concise and useful.
* Return valid JSON only.

If Gemini fails or `GEMINI_API_KEY` is missing:

* Return a deterministic fallback explanation.
* The app should still work.

Display disclaimer:

> AI suggestions may be imperfect. Always verify eligibility, deadlines, and requirements from the official source.

---

# 9. Dashboard

Create `/dashboard`.

The dashboard should show:

* User profile summary
* Top matched opportunities
* Saved opportunities preview
* Upcoming deadlines
* Recommended categories
* Button to update profile
* Button to browse opportunities

The dashboard should automatically rank all opportunities by match score using the deterministic scoring function.

Each recommended opportunity card should show:

* Title
* Organization
* Category
* Deadline
* Match score
* Match badge
* Key reasons
* Deadline warning if close
* Save button
* View details button

If no profile exists:

* Show a friendly message asking the user to create a profile.
* Link to `/onboarding`.

If no opportunities exist:

* Show an empty state.
* Link to admin import if appropriate.

---

# 10. Save Opportunities

Allow users to save opportunities.

Create `/saved`.

Each saved item should include:

* Opportunity title
* Organization
* Category
* Deadline
* Match score
* Notes field
* Status selector

Status options:

* Saved
* Preparing
* Applied
* Not eligible

Users should be able to:

* Save an opportunity
* Update notes
* Update status
* Remove saved opportunity

Handle duplicate saves gracefully.

---

# 11. Profile Page

Create `/profile`.

The user should be able to:

* View their profile
* Edit their profile
* Update skills
* Update interests
* Update preferred categories
* Update preferred regions
* Update career goals
* Reset/delete profile if simple enough

If delete profile is implemented:

* Also handle saved opportunities linked to the profile safely.

---

# 12. Admin Opportunity Page

Create `/admin/opportunities`.

Protect it using `ADMIN_SECRET`.

Simple protection is enough for MVP.

For example:

* Require admin secret in a form
* Store temporary admin access in a secure cookie/session
* Or require `?secret=` only if implemented carefully

Do not build a complex role system.

The admin page should allow manual creation of opportunities.

Fields:

* Title
* Organization
* Category
* Country
* Region
* Opportunity type
* Deadline
* Description
* Eligibility
* Benefits
* Application URL
* Source name
* Source URL
* Tags
* Language

Also add a JSON import box where multiple opportunities can be pasted and imported.

The JSON import should:

* Validate data
* Show errors for invalid entries
* Avoid duplicates where possible
* Import valid entries
* Show success message

This is important because the MVP should not depend on scraping yet.

---

# 13. AI Opportunity Parser for Admin

Add one useful admin AI feature.

On `/admin/opportunities`, add a textarea called:

> Paste raw opportunity text

When raw opportunity text is pasted, the admin can click:

> Extract with AI

The app should call Gemini server-side and extract structured fields:

* title
* organization
* category
* country
* region
* opportunityType
* deadline
* description
* eligibility
* benefits
* applicationUrl
* tags
* language

Then pre-fill the opportunity form.

Rules:

* If Gemini is unavailable, show a clear message.
* Do not save automatically after extraction.
* Admin must review and submit manually.
* Gemini must return structured JSON.
* Validate extracted fields before using them.

---

# 14. Opportunity Import/Ingestion Placeholder

Do not build full scraping yet.

Create a placeholder service:

```ts
opportunityIngestionService
```

This service should contain comments explaining how future integrations can work:

* RSS feeds
* Official APIs
* Selected websites
* Newsletters
* Manual CSV/JSON import
* Google Programmable Search
* Partner submissions

Do not implement aggressive web scraping.

Do not create unreliable scraping code.

MVP data should come from:

* Seed JSON
* Manual admin form
* Admin JSON import
* AI parsing of raw text

---

# 15. Bilingual Support Preparation

The MVP can be English-first.

But structure it so French can be added easily.

Create:

* `/lib/i18n/en.ts`
* `/lib/i18n/fr.ts`

Add basic labels for:

* Navigation
* Common buttons
* Main sections
* Empty states
* Form labels
* Match badges
* Disclaimers

Do not overbuild complex internationalization yet.

---

# 16. Design Direction

Radarly should feel like a serious AI productivity product.

Design style:

* Modern
* Clean
* Professional
* Mobile-first
* Trustworthy
* Slightly futuristic
* Elegant
* Structured
* Calm
* Fast
* Not childish
* Not overloaded

Avoid:

* Excessive gradients
* Excessive animations
* Too many colors
* Fake hype
* Generic job board layout
* Cluttered UI

The app should feel useful and credible.

Suggested visual direction:

* Dark or light professional interface
* Clean cards
* Soft borders
* Clear typography
* Strong spacing
* Search and filters that feel smooth
* Dashboard with clear hierarchy
* Opportunity cards that are easy to scan

Use responsive design for:

* Mobile
* Tablet
* Desktop

---

# 17. Legal and Trust Notices

Add simple disclaimers across the app where appropriate:

* Radarly does not guarantee acceptance.
* Match scores are only guidance.
* Users must verify deadlines and eligibility from official sources.
* AI explanations may be imperfect.
* Demo opportunities are for testing unless marked with real source URLs.

Create `/privacy`.

The privacy page should explain:

* What profile data is stored
* Why it is stored
* How it is used for matching
* That AI processing may use profile and opportunity data to generate explanations
* That users should avoid entering highly sensitive personal information
* How users can reset or delete their profile if implemented

Create `/about`.

The about page should explain:

* What Radarly does
* Who it helps
* Why it exists
* The MVP limitation that opportunities should be verified from official sources

---

# 18. Environment Variables

Create `.env.example`.

Include:

```env
DATABASE_URL=""
GEMINI_API_KEY=""
ADMIN_SECRET="change-this-secret"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

Explain in comments or documentation:

* `DATABASE_URL` should be the Supabase PostgreSQL connection string.
* `GEMINI_API_KEY` is used server-side for AI explanations and parsing.
* `ADMIN_SECRET` protects the simple admin page.
* `NEXT_PUBLIC_APP_URL` should be the deployed Netlify URL in production.

Do not commit real secrets.

---

# 19. Supabase Requirements

Use Supabase as the production PostgreSQL database.

Important:

* Use Supabase PostgreSQL through Prisma.
* Do not use Supabase Auth unless it is necessary.
* Do not use Supabase Storage unless it is necessary.
* Do not expose database credentials in the frontend.
* All database operations should go through safe server-side logic.
* Prisma migrations should work with Supabase PostgreSQL.

Add setup instructions:

1. Create a Supabase project.
2. Get the PostgreSQL connection string.
3. Add the connection string to `DATABASE_URL`.
4. Run Prisma migration.
5. Run the opportunity seed script.
6. Add the same `DATABASE_URL` to Netlify environment variables.

---

# 20. Netlify Requirements

Make sure the app can deploy on Netlify.

Add:

* `netlify.toml` if needed
* Clear build instructions
* Clear environment variable instructions
* Clear migration instructions

The final documentation should include:

## Local Development

```bash
npm install
npx prisma generate
npx prisma migrate dev
npm run seed:opportunities
npm run dev
```

## Production Deployment on Netlify

Steps:

1. Push code to GitHub.
2. Create Supabase project.
3. Add Supabase `DATABASE_URL`.
4. Connect GitHub repo to Netlify.
5. Add environment variables in Netlify:

   * `DATABASE_URL`
   * `GEMINI_API_KEY`
   * `ADMIN_SECRET`
   * `NEXT_PUBLIC_APP_URL`
6. Set build command:

   * `npm run build`
7. Deploy.
8. Run production migrations using a safe documented method.

If migrations cannot run automatically on Netlify, explain the recommended manual migration command.

---

# 21. Code Quality Requirements

Use:

* TypeScript everywhere
* Reusable components
* Clear folder structure
* Zod validation
* Server-side validation
* Clean error handling
* Loading states
* Empty states
* Responsive layouts
* Accessible forms
* Good naming
* Useful comments only where needed

Avoid:

* Overengineering
* Unrequested features
* Payment logic
* Subscription logic
* Advanced authentication
* Heavy scraping
* Fake data claims
* Hardcoded secrets

Make sure:

* `npm run dev` works
* `npm run build` works
* `npm run lint` works if linting is configured
* Prisma generation works
* Database seed works
* Gemini fallback works without an API key

---

# 22. Testing Requirements

Add basic tests where reasonable.

Prioritize tests for:

* Match scoring utility
* Opportunity import validation
* Gemini fallback behavior
* Deadline status logic
* Saved opportunity duplicate handling if simple

If a full test framework is not already configured, add a lightweight setup or explain how to test manually.

At minimum, make sure the app can be manually tested from:

* Landing page
* Onboarding
* Dashboard
* Opportunity browse
* Opportunity detail
* Match check
* Save opportunity
* Saved page
* Admin import
* AI parser fallback

---

# 23. Suggested Folder Structure

Use a clean structure similar to this if appropriate:

```txt
/app
  /admin
    /opportunities
  /api
  /dashboard
  /onboarding
  /opportunities
    /[id]
  /profile
  /saved
  /about
  /privacy
/components
  /ui
  /layout
  /opportunities
  /profile
  /dashboard
/lib
  /ai
  /db
  /i18n
  /matching
  /validation
  /utils
/prisma
  schema.prisma
/data
  opportunities.seed.json
/scripts
  seed-opportunities.ts
/public
  manifest.json
```

Adapt this if the existing project structure is different.

---

# 24. Final Deliverable

After implementation, provide a clear summary with:

* What was built
* Created files
* Modified files
* Setup instructions
* Supabase setup instructions
* Netlify deployment instructions
* Environment variable instructions
* How to run locally
* How to run Prisma migrations
* How to seed opportunities
* How to test Gemini integration
* How fallback works without Gemini
* Known limitations
* Suggested version 2 improvements

---

# 25. Version 2 Ideas

Do not build these now, but mention them as future improvements:

* Real authentication
* User accounts
* Email alerts
* Push notifications
* Calendar reminders
* Real opportunity source integrations
* RSS/API ingestion
* Newsletter parsing
* Application document review
* CV/resume analysis
* Motivation letter assistant
* French UI
* Admin dashboard analytics
* Paid plans
* Institutional partnerships
* Mobile app wrapper

Do not implement these in the MVP unless they are already naturally supported by the basic architecture.

---

# Final Reminder

This is only an MVP.

The most important thing is that a user can:

1. Create a profile
2. Browse opportunities
3. Get ranked matches
4. Understand why an opportunity matches them
5. Save opportunities
6. Use the app on mobile as a PWA
7. Let admin add/import opportunities manually
8. Deploy successfully on Netlify using Supabase PostgreSQL

Build Radarly as a clean, credible, functional first version.

Do not overbuild.

Do not add subscriptions.

Do not add paid plans.

Do not add complex scraping.

Focus on validating the core product idea.
