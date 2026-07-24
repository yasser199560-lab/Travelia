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
| Auth / security | bcryptjs, rate-limiter-flexible, express-mongo-sanitize, XSS |
| Logging | Winston |

## Project structure

```
travelia/
├── docs/                    # UI mockups, ERD, generated PDFs
├── public/                  # Static assets (logo, images)
├── scripts/                 # PDF documentation generators
├── src/
│   ├── app/
│   │   ├── (public)/        # Landing, destinations, login
│   │   ├── (traveler)/      # Customer dashboard (/dashboard)
│   │   ├── (admin)/         # Admin panel (/admin)
│   │   └── api/             # API routes
│   ├── components/ui/       # Shared UI primitives
│   ├── lib/                 # DB, API helpers, security, logger
│   ├── models/              # Mongoose schemas (14 collections)
│   ├── validators/          # Zod schemas mirroring models
│   └── types/               # Shared TypeScript types
├── .env.example
└── package.json
```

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

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Route | Description |
|-------|-------------|
| `/` | Public landing |
| `/destinations` | Destination listing |
| `/login` | Sign in |
| `/dashboard` | Traveler dashboard |
| `/admin` | Admin dashboard |
| `/api/health` | Health check endpoint |

### Other scripts

```bash
npm run build          # Production build
npm run start          # Start production server
npm run lint           # ESLint
npm run format         # Prettier write
npm run format:check   # Prettier check
```

## Data model

14 MongoDB collections:

`users` · `categories` · `moods` · `destinations` · `activities` · `trips` · `bookings` · `payments` · `reviews` · `favorites` · `notifications` · `checklists` · `expenses` · `visitedPlaces`

Key business rules:

- **Passport verification** — Admin verifies a user's passport once (`verificationStatus: verified`). Required before any booking.
- **One seat per booking** — Each booking represents one traveler (the logged-in user). Capacity is tracked on destinations and activities.
- **Passport snapshot** — Bookings can store a passport snapshot when `usePassportDetails` is enabled.
- **Role-based access** — `customer` → `/dashboard/*`, `admin` → `/admin/*`.

See `docs/travelia-erd.png` for the entity-relationship diagram.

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

Screen mockups live in `docs/` (`travelia-landing.png`, `travelia-login-ui.png`, etc.).

### Generate documentation PDFs

Requires Python 3 with `reportlab` and `pillow`:

```bash
pip install reportlab pillow
python scripts/generate_db_pdf.py
python scripts/generate_ui_ux_pdf.py
```

Outputs:

- `docs/Travelia-Database-Design.pdf`
- `docs/Travelia-UI-UX-Documentation.pdf`

## API conventions

- Responses use a consistent JSON envelope: `{ success, message, data, errors }`
- Input validated with Zod schemas in `src/validators/`
- Routes wrapped with `apiHandler` from `src/lib/api/handler.ts`
- Booking routes must call `assertUserCanBook()` from `src/lib/booking/eligibility.ts`

## Development status

| Area | Status |
|------|--------|
| Mongoose models & Zod validators | Done |
| Route shells (public, traveler, admin) | Scaffolded |
| UI components (Button, Input, Text, Container) | Done |
| MongoDB connection (`connectDB`) | Pending |
| Auth APIs & session | Pending |
| Full page UI from mockups | Pending |
| Security middleware (rate limit, CORS, sanitize) | Partial |

## License

Private academic / team project. All rights reserved.
