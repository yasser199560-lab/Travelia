# Travelia

**Travelia** is a full-stack travel guide and booking platform. Travelers discover destinations, verify their passport once, plan trips, and book activities. Administrators manage content, verify users, and monitor operations from a dedicated dashboard.

Built with **Next.js 16**, **TypeScript**, **MongoDB**, and **Mongoose**, using a **mobile-first** design system.

<p align="center">
  <img src="public/travelia-logo.png" alt="Travelia logo" width="160" />
</p>

## Team

| Name | Role |
|------|------|
| Fatima Ghazzawi | Developer |
| Yasser Kayed | Developer |
| Sumaya Aboud | Developer |

## Features

### Client (Traveler)

- Browse landing page, destinations, and explore-by-mood
- Register (3-step flow), login, forgot password
- Personal dashboard: trips, bookings, favorites, budget, checklist, visited places
- One-time passport upload and admin verification before booking
- Book destinations and activities (one booking = one traveler)
- Pay with **Stripe Checkout**; booking confirms when the webhook reports payment success

### Admin

- Analytics dashboard (destinations map, verification funnel, capacity, booking trends)
- Manage users, passport verification (approve / reject)
- CRUD for destinations, activities, categories, moods
- Oversee bookings, payments, reviews, and notifications

## Tech stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| UI | React 19, Tailwind CSS 4 |
| Database | MongoDB + Mongoose 9 |
| Validation | Zod 4 |
| Auth | Auth.js v5 (JWT), Credentials + Google OAuth |
| Auth / security | bcryptjs, rate-limiter-flexible, XSS sanitize, secure cookies |
| Forms | React Hook Form + Zod |
| Email | Nodemailer (dev) / Resend (prod) |
| Payments | Stripe Checkout + webhooks |
| Logging | Winston |



## Getting started

### Prerequisites

- **Node.js** 20+
- **MongoDB** 6+ (local or Atlas)
- **npm** (or pnpm / yarn)

### Installation

```bash
git clone <repository-url>
cd travelia
npm install
```

### Environment variables

Copy the example file and fill in your values:

```bash
cp .env.example .env.local
```

| Variable | Description |
|----------|-------------|
| `NODE_ENV` | `development` or `production` |
| `MONGODB_URI` | MongoDB connection string |
| `NEXT_PUBLIC_APP_URL` | Public app URL (e.g. `http://localhost:3000`) |
| `CORS_ORIGINS` | Comma-separated allowed origins |
| `AUTH_SECRET` | Auth.js secret (`openssl rand -base64 32`) |
| `AUTH_URL` | Auth base URL (usually same as app URL) |
| `AUTH_GOOGLE_ID` / `AUTH_GOOGLE_SECRET` | Google OAuth credentials |
| `EMAIL_PROVIDER` | `nodemailer`, `elasticemail`, or `resend` |
| `EMAIL_FROM` | From address for transactional email (must be verified with your provider) |
| `ELASTIC_EMAIL_USERNAME` / `ELASTIC_EMAIL_API_KEY` | Elastic Email account email + API key |
| `SMTP_HOST` / `SMTP_PORT` / `SMTP_USER` / `SMTP_PASS` | SMTP relay (Mailpit, Elastic Email, etc.) |
| `RESEND_API_KEY` | Production email via Resend |
| `STRIPE_SECRET_KEY` | Stripe secret key (`sk_test_…` / `sk_live_…`) |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key (`pk_test_…` / `pk_live_…`) |
| `STRIPE_WEBHOOK_SECRET` | Webhook signing secret (`whsec_…`) from Dashboard or `stripe listen` |

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Route | Description |
|-------|-------------|
| `/` | Public landing |
| `/destinations` | Destination listing |
| `/login` | Sign in (credentials + Google) |
| `/register` | Create account |
| `/forgot-password` | Request password reset |
| `/reset-password` | Set new password |
| `/verify-email` | Confirm email from link |
| `/dashboard` | Traveler dashboard (auth required) |
| `/admin` | Admin dashboard (ADMIN role) |
| `/api/health` | Health check (+ DB) |
| `/api/auth/*` | Auth.js + register / reset / verify APIs |

### Other scripts

```bash
npm run build          # Production build
npm run start          # Start production server
npm run lint           # ESLint
npm run format         # Prettier write
npm run format:check   # Prettier check
```

## Authentication

Auth.js v5 with **JWT sessions** (no database sessions). Roles: `TRAVELER` | `ADMIN`.

- Credentials login requires `emailVerified === true`
- Google OAuth auto-creates travelers with `emailVerified: true`
- Passport travel verification (`isVerified`) remains separate from email verification
- Middleware protects `/dashboard/**` and `/admin/**`


## Data model

14 MongoDB collections:

`users` · `categories` · `moods` · `destinations` · `activities` · `trips` · `bookings` · `payments` · `reviews` · `favorites` · `notifications` · `checklists` · `expenses` · `visitedPlaces`

Key business rules:

- **Passport verification** — Admin verifies a user's passport once (`verificationStatus: verified`). Required before any booking.
- **One seat per booking** — Each booking represents one traveler (the logged-in user). Capacity is tracked on destinations and activities.
- **Passport snapshot** — Bookings can store a passport snapshot when `usePassportDetails` is enabled.
- **Pay then confirm** — New bookings start as `pending` / `paymentStatus: pending`. Stripe webhook sets `confirmed` + `paid`. Expired/failed checkout cancels the booking and releases the seat.
- **Role-based access** — `customer` → `/dashboard/*`, `admin` → `/admin/*`.


## Payments (Stripe)

Flow: create booking → `POST /api/payments/checkout` → **Embedded Checkout** modal on the same page → `POST /api/webhooks/stripe` confirms payment.

| Endpoint | Purpose |
|----------|---------|
| `POST /api/payments/checkout` | Authenticated traveler; body `{ bookingId }` → `{ clientSecret }` for Embedded Checkout |
| `POST /api/webhooks/stripe` | Stripe webhook (signature verified; no auth cookie) |


## Design system

Mobile-first UI with a teal-and-navy palette:

| Role | Hex |
|------|-----|
| Teal (primary) | `#127E83` |
| Sky blue | `#51A5D6` |
| Deep blue | `#002642` |
| Navy | `#012A3E` |
| Turquoise (accent) | `#34BDAF` |
| Success | `#19B67E` |
| Error | `#E4574A` |




