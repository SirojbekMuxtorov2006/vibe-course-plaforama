# Architecture

## Frontend

The app uses Next.js App Router with server components by default. Client components are isolated to interactive surfaces like Framer Motion transitions and the AI assistant panel. Tailwind tokens in `app/globals.css` implement the glassmorphism, dark mode, neon accents, and loading skeletons.

## Backend

API routes live under `app/api`. Prisma is the database access layer, configured for Neon PostgreSQL. Auth.js/NextAuth uses Prisma adapter models and JWT sessions. Stripe checkout and webhook routes are isolated under `app/api/stripe`.

## Data Model

Core relationships:

- Users author courses, enroll in courses, earn certificates, make payments, save wishlist items, write reviews, and create lesson notes.
- Courses belong to categories and have ordered lessons.
- Enrollments track progress and completion.
- Subscriptions and payments store Stripe state.
- Notifications support dashboard and live-chat style product messages.

## AI

`/api/ai/assistant` calls OpenAI when `OPENAI_API_KEY` exists and returns a high-quality fallback when it does not. `/api/ai/roadmap` returns structured weekly roadmap data for dashboard rendering.

## Performance

- App Router server rendering.
- Optimized remote image patterns.
- Lazy route loading by default.
- SEO metadata, sitemap, and robots.
- Small reusable UI primitives with no heavyweight design runtime.

## Security

- Protected dashboard matchers in `middleware.ts`.
- Role gates for admin and instructor routes.
- Stripe webhook signature validation.
- Passwords hashed with bcrypt.
- Prisma relations use cascade/delete behavior intentionally.
