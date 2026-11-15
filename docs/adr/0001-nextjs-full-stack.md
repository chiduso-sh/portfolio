# ADR 0001: Next.js full-stack on Vercel with Neon and Brevo

**Status:** Accepted · 2026-11-15

## Context

The portfolio needs a backend: a contact form that persists and notifies, and an authenticated admin inbox. It is maintained by one person, and the owner already shipped verdant-supply-co on this same stack.

## Decision

- **Next.js 16 (App Router)** for both the UI and the server. Server Actions handle the contact form and admin mutations, so there is no separate API to version.
- **Neon Postgres + Drizzle ORM**, using the HTTP driver (no connection pool to manage on serverless). Migrations are generated into `drizzle/` and committed.
- **Auth.js v5 with GitHub**, JWT sessions, and a `signIn` callback that only admits `ADMIN_GITHUB_ID`. With no other users there are no user tables.
- **Brevo HTTP API** called with `fetch`, so there's no SDK dependency for a single request.
- **Motion** for animation and **React Three Fiber** for the single hero object. Both are lazy where possible.
- **Vercel** hosting, with GitHub Actions as the quality gate.

## Consequences

- A Neon project, a Brevo account, a GitHub OAuth app and a Vercel project are required to run the backend. The site still builds and renders without them.
- Rate limiting reads the `messages` table, so there's no extra store such as Redis. This is fine at portfolio traffic and should be revisited if it ever isn't.
- Moving off Vercel would mean replacing `after()` and checking the `x-forwarded-for` behaviour of the new host.
