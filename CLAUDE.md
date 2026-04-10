# Launchkit

Distribution studio monorepo by Devizer. pnpm + Turborepo + Next.js + Express + Firebase + shared TypeScript package.

> **Internal operations** are managed in `../launchkit-ops`. That repo contains client data, playbooks, and operational context for the distribution studio. This repo is the client-facing site and product.

## Commands

```bash
pnpm dev          # Start all apps (web :3000, server :3001)
pnpm build        # Build all apps
pnpm lint         # Lint all apps
pnpm test         # Run all tests
pnpm format       # Format all files with Prettier
pnpm format:check # Check formatting

# Secrets (1Password)
pnpm secrets                 # Populate .env files from 1Password

# Setup
./scripts/setup.sh           # First-time setup (install deps)
./scripts/rename-project.sh <name>  # Rename @launchkit → @yourproject
```

## Architecture

```
launchkit/
├── apps/
│   ├── web/         @launchkit/web     Next.js 15 + Tailwind v4 + Firebase Auth
│   ├── server/      @launchkit/server  Express 5 + tsx (health endpoint)
│   └── docs/        @launchkit/docs    Mintlify documentation site
├── packages/
│   └── shared/      @launchkit/shared  Constants (no build step)
├── firestore.rules                     Firestore security rules
├── firebase.json                       Firebase config
└── scripts/                            Setup, rename utilities
```

### Data Flow

```
┌─────────────────────────────────────────────┐
│           DigitalOcean App Platform         │
│  ┌─────────────────┐  ┌──────────────────┐  │
│  │ /  → web        │  │ /backend → server│  │
│  │ (Next.js :3000) │  │ (Express :3001)  │  │
│  └────────┬────────┘  └────────┬─────────┘  │
└───────────┼────────────────────┼────────────┘
            │                    │
       ┌────▼────────────────────┘
       │    Firebase (Cloud)
       │    Auth (Google) + Firestore
       └─────────────────────────
       (web only — Express has no Firebase dep yet)
```

Web connects to Firebase for auth and Firestore. Express server is a shell with /health only (add Firebase when needed).

## Patterns

### Add a new page

Create `apps/web/src/app/<route>/page.tsx`:

```tsx
export default function MyPage() {
  return <main className="mx-auto max-w-4xl p-8">...</main>
}
```

For protected pages, add auth check:

```tsx
import { redirect } from 'next/navigation'
import { getSessionUser } from '@/lib/firebase/session'

export default async function ProtectedPage() {
  const user = await getSessionUser()
  if (!user) redirect('/')
  return <main>Welcome, {user.email}</main>
}
```

### Add an API route (Next.js)

Create `apps/web/src/app/api/<route>/route.ts`:

```tsx
import { NextResponse } from 'next/server'
import { adminDb } from '@/lib/firebase/admin'

export async function GET() {
  const snapshot = await adminDb.collection('my-collection').get()
  const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
  return NextResponse.json(data)
}
```

### Add an Express route

1. Create `apps/server/src/routes/<name>.ts`:

```tsx
import { Router } from 'express'

export const myRouter = Router()

myRouter.get('/', async (_req, res) => {
  res.json({ data: [] })
})
```

2. Register in `apps/server/src/index.ts`:

```tsx
import { myRouter } from './routes/my-route'
app.use('/my-route', myRouter)
```

### Add a Firestore collection

1. Update `firestore.rules` with security rules for the new collection
2. Deploy rules: `firebase deploy --only firestore:rules`
3. Add types to `packages/shared/src/types.ts` if shared across apps

### Add a shared type

1. Add to `packages/shared/src/types.ts`
2. Export from `packages/shared/src/index.ts`
3. Import in apps: `import { MyType } from '@launchkit/shared'`

## Conventions

- **TypeScript**: Strict mode, `noUncheckedIndexedAccess` enabled
- **Formatting**: Prettier -- 150 char width, single quotes, no semicolons
- **Imports**: Use `@/*` alias in web app (maps to `src/*`). Use `@launchkit/shared` for shared code.
- **Components**: Server components by default. Add `'use client'` only when needed (hooks, event handlers, browser APIs).
- **Naming**: kebab-case files, PascalCase components, camelCase functions/variables
- **CSS**: Tailwind v4 utility classes. Custom theme vars in `globals.css` via `@theme inline`. No `tailwind.config.ts` -- Tailwind v4 is CSS-first.
- **Error handling**: Use Sentry for error tracking. Error boundaries in `error.tsx` and `global-error.tsx`. Express has global error middleware.
- **Testing**: Vitest for all packages. `jsdom` environment for web tests. Tests live next to source files (`*.test.ts` / `*.test.tsx`).

## Firebase

### Auth flow

```
User clicks "Sign In" -> Google Sign-In popup (@jbcapital.be only)
  -> Firebase JS SDK returns ID token
  -> Client POST to /api/auth/session with ID token
  -> API route: Firebase Admin creates session cookie (14 days)
  -> Sets httpOnly __session cookie
  -> Redirect to /dashboard

Middleware -> checks __session cookie presence on /dashboard/*
  -> If missing, redirect to /
Server components -> verifySessionCookie() via Firebase Admin
  -> Enforce @jbcapital.be domain server-side

Sign out -> POST /api/auth/signout -> delete __session cookie
```

### Client usage

- **Browser (client components)**: `import { auth, googleProvider } from '@/lib/firebase/client'` -- Firebase JS SDK for Google Sign-In
- **Server components / route handlers**: `import { getSessionUser } from '@/lib/firebase/session'` -- verifies session cookie, returns decoded user or null
- **Firestore (server-side only)**: `import { adminDb } from '@/lib/firebase/admin'` -- Firebase Admin SDK, full access

### Domain restriction

Authentication is restricted to `@jbcapital.be` Google accounts:
- Google OAuth `hd` parameter filters the account picker (UX hint, not security)
- Client-side email check after sign-in (immediate feedback)
- `getSessionUser()` enforces domain server-side (security boundary)
- Firestore rules restrict data access to `@jbcapital.be` emails

### Firestore security rules

Rules are defined in `firestore.rules` at the repo root. Deploy with:

```bash
firebase deploy --only firestore:rules
```

Pattern for new collections:

```
match /my-collection/{docId} {
  allow read, write: if request.auth != null
    && request.auth.token.email.matches('.*@jbcapital\\.be$');
}
```

## Secrets Management (1Password)

Secrets are managed via [1Password CLI](https://developer.1password.com/docs/cli/get-started) using `.env.tpl` template files. These templates use `op://` references that get resolved to real values at inject time.

### How it works

```
.env.tpl  (committed, contains op:// references)
    |  op inject
.env.local / .env  (git-ignored, contains real secrets)
```

- `.env.tpl` files are checked into git -- they contain no secrets, only `op://Vault/Item/Field` references
- `.env` / `.env.local` files are git-ignored -- they contain the resolved secret values
- The `pnpm secrets` command runs `op inject` on each `.tpl` file to produce the corresponding env file

### Quick start

```bash
# 1. Install the 1Password CLI
brew install 1password-cli

# 2. Sign in (first time only)
op signin

# 3. Populate all env files
pnpm secrets
```

### Template files

| Template | Output | App |
|----------|--------|-----|
| `apps/web/.env.tpl` | `apps/web/.env.local` | Next.js web app |
| `apps/server/.env.tpl` | `apps/server/.env` | Express server |

### 1Password vault setup

Create a vault called **Launchkit** (or rename the `op://` references in the `.tpl` files) with these items:

| Item | Fields |
|------|--------|
| **Firebase** | `api-key`, `auth-domain`, `project-id`, `service-account-key` (base64-encoded JSON) |
| **PostHog** | `public-key`, `personal-api-key`, `project-id` |
| **Sentry** | `web-dsn`, `server-dsn` |

### Adding new secrets

1. Add the secret to 1Password (in the Launchkit vault)
2. Add the `op://` reference to the relevant `.env.tpl` file
3. Add a placeholder to the corresponding `.env.example` file (for non-1Password users)
4. Run `pnpm secrets` to regenerate your local env files

## Deployment

### DigitalOcean App Platform

Configure via `.do/app.yaml.example`:

- **Web**: `pnpm build --filter=@launchkit/web`, run `cd apps/web && pnpm start`, port 3000
- **Server**: `pnpm build --filter=@launchkit/server`, run `cd apps/server && pnpm start`, port 3001
- **Routing**: `/` -> web, `/backend` -> server (prefix stripped by DO)
- **Deploy**: Link GitHub repo, auto-deploy on push to main

### Environment variables

Set in DO App Platform dashboard or `.do/app.yaml`:
- Web needs: `NEXT_PUBLIC_FIREBASE_API_KEY`, `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`, `NEXT_PUBLIC_FIREBASE_PROJECT_ID`, `FIREBASE_SERVICE_ACCOUNT_KEY`, `NEXT_PUBLIC_SITE_URL`
- Server needs: `PORT`, `ALLOWED_ORIGINS`
- Optional: `NEXT_PUBLIC_POSTHOG_KEY`, `NEXT_PUBLIC_SENTRY_DSN`, `SENTRY_DSN`

## Observability

### PostHog (analytics)

- Client-side only via `posthog-js`
- Proxied through `/ingest/*` rewrites in `next.config.ts` (avoids ad blockers)
- Sourcemap upload via `@posthog/nextjs-config` (conditional on `POSTHOG_PERSONAL_API_KEY`)
- Set `NEXT_PUBLIC_POSTHOG_KEY` to enable

### Sentry (error tracking)

- **Web**: `@sentry/nextjs` -- client, server, and edge configs
  - `sentry.client.config.ts` -- browser error tracking
  - `sentry.server.config.ts` -- server-side error tracking
  - `sentry.edge.config.ts` -- edge runtime tracking
  - `instrumentation.ts` -- hooks into Next.js server instrumentation
  - `error.tsx` + `global-error.tsx` -- error boundaries that report to Sentry
- **Server**: `@sentry/node` -- Express error handler via `Sentry.setupExpressErrorHandler(app)`
- Set `NEXT_PUBLIC_SENTRY_DSN` (web) and `SENTRY_DSN` (server) to enable

## Common tasks

### First-time setup
```bash
git clone <repo> && cd <repo>
./scripts/setup.sh
cp apps/web/.env.example apps/web/.env.local
cp apps/server/.env.example apps/server/.env
# Fill in Firebase values (or use pnpm secrets with 1Password)
pnpm dev
```

### Add a new feature (full stack)
1. Firestore collection: update `firestore.rules`, deploy rules
2. Shared types: update `packages/shared/src/types.ts` if needed
3. Server route: `apps/server/src/routes/my-feature.ts` (if Express needed)
4. Web page: `apps/web/src/app/my-feature/page.tsx`
5. Test: add `*.test.ts` files next to implementation

### Customize the project
```bash
./scripts/rename-project.sh myproject
pnpm install
# Update README.md, CLAUDE.md with your project details
```

## Anti-patterns

- **Don't** use `tailwind.config.ts` -- Tailwind v4 is CSS-first, configure via `@theme inline` in `globals.css`
- **Don't** import from `@launchkit/shared/src/...` -- use `@launchkit/shared` (the package export)
- **Don't** expose `FIREBASE_SERVICE_ACCOUNT_KEY` in `NEXT_PUBLIC_*` env vars -- it is a private key
- **Don't** log `FIREBASE_SERVICE_ACCOUNT_KEY` or include it in error responses -- it grants full admin access
- **Don't** skip the server-side domain check in `getSessionUser()` -- the Google `hd` parameter is a UX hint, not a security boundary
- **Don't** put secrets in `NEXT_PUBLIC_*` env vars -- those are exposed to the browser
- **Don't** use `postcss.config.js` -- use `postcss.config.mjs` (ESM)
- **Don't** bundle the Express server -- use `tsx` directly in production
