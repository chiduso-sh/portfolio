# chiduso — portfolio

Personal portfolio of Chiduso David Arinze, a full-stack developer. It's a Next.js 16 app with a contact backend (Postgres + email) and an owner-only admin inbox.

- What it does and why: [docs/requirements.md](docs/requirements.md)
- Stack decision: [docs/adr/0001-nextjs-full-stack.md](docs/adr/0001-nextjs-full-stack.md)

## Run locally

Requires Node 24.

```bash
npm install
cp .env.example .env.local   # fill in values; see comments in the file
npm run db:migrate           # creates the messages table in Neon
npm run dev                  # http://localhost:3000
```

The site renders without `.env.local`. Only the contact form and `/admin` need the backend values. For local GitHub sign-in, set your OAuth app's callback URL to `http://localhost:3000/api/auth/callback/github`.

## Scripts

| Script                    | Purpose                                                    |
| ------------------------- | ---------------------------------------------------------- |
| `dev` / `build` / `start` | Next.js                                                    |
| `lint` / `typecheck`      | ESLint and TypeScript                                      |
| `format` / `format:check` | Prettier                                                   |
| `test`                    | Vitest unit tests (`src/**/*.test.ts`)                     |
| `e2e`                     | Playwright against a production build (run `build` first)  |
| `db:generate`             | Create a migration after editing `src/db/schema.ts`        |
| `db:migrate`              | Apply migrations to `DATABASE_URL`                         |
| `screenshots`             | Re-capture live project screenshots into `public/projects` |

## Editing content

Everything shown on the page comes from [`src/content/profile.ts`](src/content/profile.ts). To add a project, add an entry there. If it has a `live` URL, run `npm run screenshots` to capture its preview.

## Project layout

```
src/
  app/            routes: home, /admin, Auth.js handler, server actions
  components/     UI: hero + 3D shape, project slider/card, contact form
  content/        profile.ts, the single source of site content
  db/             Drizzle schema and client
  lib/            auth, env validation, contact schema, email
drizzle/          generated SQL migrations
e2e/              Playwright tests
scripts/          screenshot capture
```

## Deploy

1. Import the repo into Vercel and add every variable from `.env.example`.
2. Set the GitHub OAuth app's callback to `https://<your-domain>/api/auth/callback/github`.
3. Run `npm run db:migrate` once against the production `DATABASE_URL`.

Pushes to `main` deploy automatically, and CI (`.github/workflows/ci.yml`) runs format, lint, typecheck, tests, build and e2e on every push and PR.
