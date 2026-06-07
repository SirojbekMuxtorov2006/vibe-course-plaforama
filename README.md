# VibeCode Academy

VibeCode Academy is a premium course platform built with Next.js 15, TypeScript, Tailwind CSS, Shadcn-style UI primitives, Framer Motion, Prisma, Neon PostgreSQL, NextAuth/Auth.js, Stripe, and Vercel.

## Features

- Glassmorphism dark UI, neon gradients, responsive layouts, skeleton loading, and page motion.
- Auth screens for login, register, forgot password, Google OAuth, GitHub OAuth, and protected dashboards.
- Course catalog, course details, video lesson curriculum, progress, certificates, wishlist, notes, reviews, ratings, search/filter-ready API.
- Student dashboard, instructor analytics/course editor, and admin operations panel.
- Stripe checkout, subscriptions-ready pricing, webhook payment persistence, invoices, and payment history schema.
- AI assistant and roadmap API endpoints with OpenAI integration and local fallback responses.
- SEO metadata, sitemap, robots, image optimization, server components by default, and Vercel-friendly deployment.

## Quick Start

```bash
npm install
cp .env.example .env
npm run db:generate
npm run db:push
npm run db:seed
npm run dev
```

Open `http://localhost:3000`.

Demo accounts after seeding:

- `student@vibecode.academy` / `VibeCode123!`
- `instructor@vibecode.academy` / `VibeCode123!`

## Database

The Prisma schema includes `User`, `Course`, `Lesson`, `Enrollment`, `Certificate`, `Payment`, `Review`, `Category`, `Notification`, `Subscription`, `Wishlist`, `Note`, OAuth account/session models, verification tokens, and lesson completions.

Neon setup:

1. Create a Neon project.
2. Copy the pooled PostgreSQL connection string.
3. Set `DATABASE_URL` in `.env` and Vercel.
4. Run `npm run db:push` or `prisma migrate deploy` in production.

## API Architecture

- `GET /api/courses` lists/searches published courses.
- `PATCH /api/courses/[id]` lets instructors/admins edit courses.
- `POST /api/auth/register` creates credential accounts.
- `POST /api/auth/forgot-password` records recovery intent and is ready for email provider wiring.
- `POST /api/stripe/checkout` creates payment or subscription checkout sessions.
- `POST /api/stripe/webhook` records completed payments.
- `POST /api/ai/assistant` powers the course assistant.
- `POST /api/ai/roadmap` generates a learning roadmap.
- `GET /api/notifications` returns user notifications.
- `POST /api/newsletter` captures newsletter intent.

## Deployment

1. Push the repo to GitHub.
2. Import into Vercel.
3. Add all variables from `.env.example`.
4. Add Neon as the production database.
5. Configure Google/GitHub OAuth callback URLs:
   - `https://your-domain.com/api/auth/callback/google`
   - `https://your-domain.com/api/auth/callback/github`
6. Configure Stripe webhook:
   - `https://your-domain.com/api/stripe/webhook`
7. Run `npm run build`.

For production migrations, prefer:

```bash
npx prisma migrate deploy
npx prisma db seed
```

## Project Structure

```text
app/                  App Router pages and API routes
components/           UI, landing, course, AI, and dashboard components
lib/                  Auth, Prisma, Stripe, AI, utilities, course data
prisma/               Database schema and seed script
docs/                 Architecture documentation
public/               Static assets
```

## Production Notes

Wire a transactional email provider for verification and password reset delivery, replace placeholder course videos with signed upload/storage URLs, and add Stripe customer portal routes before accepting real money.
