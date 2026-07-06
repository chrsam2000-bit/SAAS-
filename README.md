# Launchpad — SaaS Starter Kit

A production-ready, domain-agnostic **SaaS starter kit**. It ships the parts
every SaaS needs — authentication, multi-tenant organizations, subscription
billing and a polished dashboard — so you can start on the features that make
your product unique.

Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS** and
**Prisma** (SQLite by default).

<!-- Replace this with a real screenshot in your fork. -->
> Landing page, auth, dashboard with a full CRUD example, billing and settings — all wired up.

---

## Features

- 🔐 **Authentication** — email + password sign-up/login with hashed
  credentials (bcrypt) and secure, revocable, database-backed sessions in
  httpOnly cookies. No third-party auth lock-in.
- 🏢 **Multi-tenant organizations** — every account gets an organization with
  roles (`OWNER` / `ADMIN` / `MEMBER`). All data is scoped to the tenant.
- 💳 **Subscription billing** — `FREE`, `PRO` and `BUSINESS` plans with
  per-plan limits enforced in the API. Ships in **mock mode** (no payment
  provider required); structured to drop in Stripe.
- 📊 **Dashboard** — responsive shell with sidebar navigation, an overview with
  live stats, and a complete **Projects** CRUD example to build on.
- ⚙️ **Account settings** — update your profile, change your password (which
  revokes other sessions) and delete your account.
- 🧱 **Type-safe** — TypeScript everywhere, Zod-validated API inputs and a
  Prisma schema as the single source of truth.
- ✅ **Production DX** — ESLint, a `typecheck` script, Vitest tests and a
  GitHub Actions CI pipeline.

## Tech stack

| Layer      | Choice                                   |
| ---------- | ---------------------------------------- |
| Framework  | Next.js 15 (App Router, Server Components) |
| Language   | TypeScript                               |
| Styling    | Tailwind CSS                             |
| Database   | Prisma ORM + SQLite (swap for Postgres)  |
| Auth       | Custom session cookies + bcrypt          |
| Validation | Zod                                      |
| Tests      | Vitest                                   |

## Quick start

```bash
# 1. Install dependencies (also generates the Prisma client)
npm install

# 2. Set up environment variables
cp .env.example .env

# 3. Create the SQLite database and seed a demo account
npm run db:migrate      # applies migrations
npm run db:seed         # seeds demo@saas.dev / password123

# 4. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and log in with the demo
account:

- **Email:** `demo@saas.dev`
- **Password:** `password123`

## Scripts

| Script              | Description                                    |
| ------------------- | ---------------------------------------------- |
| `npm run dev`       | Start the development server                   |
| `npm run build`     | Generate the Prisma client and build for prod  |
| `npm start`         | Start the production server                    |
| `npm run lint`      | Run ESLint                                     |
| `npm run typecheck` | Type-check with `tsc --noEmit`                 |
| `npm test`          | Run the Vitest test suite                      |
| `npm run db:migrate`| Create/apply migrations (dev)                  |
| `npm run db:seed`   | Seed the database with demo data               |
| `npm run db:reset`  | Drop, re-migrate and re-seed the database      |
| `npm run db:studio` | Open Prisma Studio                             |

## Project structure

```
prisma/
  schema.prisma        # Data model: User, Session, Organization, Membership,
                       #   Subscription, Project
  seed.ts              # Demo data
src/
  app/
    page.tsx           # Marketing landing page
    login, signup/     # Auth pages
    dashboard/         # Protected app (overview, projects, billing, settings)
    api/               # Route handlers (auth, projects, billing, account, health)
  components/
    ui/                # Button, Input, Card, Badge, Logo …
    marketing/         # Navbar, Hero, Features, Pricing, FAQ, CTA, Footer
    auth/              # Auth shell + forms
    dashboard/         # Shell, stat cards, managers, forms
  lib/
    db.ts              # Prisma client singleton
    auth.ts            # Session-aware auth context helpers
    session.ts         # Cookie/session creation & lookup
    password.ts        # bcrypt hashing
    plans.ts           # Plan definitions & limits
    validation.ts      # Zod schemas
    http.ts            # API error handling & body parsing
  middleware.ts        # Redirects unauthenticated users away from /dashboard
tests/                 # Vitest unit tests
```

## How authentication works

1. On sign-up/login the server hashes the password with bcrypt, creates a
   `Session` row storing the **SHA-256 hash** of a random token, and sets that
   token in an httpOnly, `SameSite=Lax` cookie.
2. Server Components resolve the current user via `getAuth()` (`src/lib/auth.ts`),
   which reads the cookie and looks up the (non-expired) session.
3. `middleware.ts` gives a fast redirect for unauthenticated visitors to
   `/dashboard/*`; the real check always happens in the dashboard layout.

Changing your password or deleting your account revokes sessions server-side.

## Multi-tenancy

Each user belongs to one or more organizations through a `Membership` (which
carries their `Role`). Projects, subscriptions and members all hang off the
organization, and every API query is scoped to the caller's organization — so
tenants can never see or modify each other's data.

## Going to production

- **Database:** SQLite is used for a zero-config local setup. For production,
  set `provider = "postgresql"` in `prisma/schema.prisma`, point `DATABASE_URL`
  at your database, and run `npm run db:deploy`.
- **Real billing:** the billing flow is a mock — changing a plan updates the
  subscription directly (see `src/app/api/billing/route.ts`). To charge real
  customers, create a Stripe Checkout session there and move the plan change
  into a Stripe webhook handler.
- **Secrets & cookies:** cookies are marked `Secure` automatically in
  production (`NODE_ENV=production`). Serve over HTTPS.

## Testing

```bash
npm test
```

The suite covers the validation schemas, password hashing, plan definitions and
utility helpers. Extend it with integration tests against a throwaway database
as you add features.

## License

[MIT](./LICENSE)
