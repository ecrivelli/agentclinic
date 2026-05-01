# Tech Stack

The smallest stack that delivers the mission. Optimized for one thing: **a student clones the repo, runs two commands, and sees the clinic on `localhost:3000`.** No Docker, no cloud accounts, no global tools.

## The "two commands" promise

```
npm install
npm run dev
```

That's the bar. If we add anything that breaks it, we remove the thing — not the bar.

## What's in

| Layer | Choice | Why it stays |
| --- | --- | --- |
| Runtime | Node.js LTS | One install; ships with `npm`. |
| Package mgr | **npm** | Comes with Node. No `corepack`, no `pnpm`, no surprises. |
| Language | TypeScript (strict) | Required by the mission. |
| Framework | **Next.js (App Router)** | One framework for marketing, dashboard, and server logic. Server-side TS via Server Components and Server Actions. |
| UI | Tailwind CSS + shadcn/ui | Tailwind gives modern look out of the box. shadcn/ui is copy-pasted components, not a dependency — zero install weight. |
| Forms | Native `form` elements + Server Actions + `FormData` | No form library. Server Actions handle submission directly. |
| Validation | Zod | Tiny, parses `FormData` into typed inputs at the Server Action boundary. |
| Database | **SQLite** (file: `dev.db`) | One file. No server, no Docker, no provisioning. Works offline (matters for conference demos). |
| ORM | Prisma (`provider = "sqlite"`) | Schema-first, generates typed client, ships migrations. Same API as a future Postgres swap. |
| Auth (MVP) | **None** — "pick who you are" picker in dev | Real auth is a distraction for the teaching scope. We mock identity with a dropdown of seeded agents/staff. |
| Lint | ESLint (Next.js default config) | One file, zero extra setup. |
| Format | Prettier (default config) | Optional but trivially small. |
| Tests | **Vitest** | Validation suite for Zod schemas, Server Actions, and pure domain logic. Same TS config as the app, near-zero install weight, no separate runner. Exposed as `npm test`. |

## What's deliberately out (for now)

- **Postgres / managed DB** — needs Docker or a cloud account. Out.
- **pnpm / yarn** — extra global install. Out; npm is fine at this size.
- **Auth.js / NextAuth** — adds env vars, providers, callbacks. Out until we genuinely need real identity.
- **React Hook Form** — Server Actions + `FormData` cover our forms. Out.
- **Playwright, GitHub Actions CI** — valuable in a real product, noise in a teaching artifact. Out for the MVP; can be added later as their own phase if needed. (Vitest moved in: see "What's in" — used for validation tests at the Server Action / Zod boundary.)
- **Vercel deploy / hosted DB** — the project is meant to run on a laptop. Deployment is post-MVP and will come with its own short doc when we get there.
- **Docker, devcontainers, Makefiles** — not needed; `npm install && npm run dev` does it.

## Constraints / rules

- **Server-side TypeScript only** for data and business logic. No client-side DB calls.
- **One framework, one ORM, one DB file.** Adding any new runtime dependency requires a written reason in the PR.
- **Two-command setup must keep working.** Any change that breaks `npm install && npm run dev` on a fresh clone is rejected.
- **Browser support:** latest two versions of evergreen browsers (Chrome, Edge, Firefox, Safari).
- **Responsive by default.** Every screen must work from `≈375px` (mobile portrait) through `≈1440px+` (desktop). Mobile-first CSS: base styles target the smallest viewport, breakpoints (`min-width: 640px`, `1024px`) add room as space allows. No fixed pixel layouts, no horizontal scroll, no content cut off behind chrome. Tailwind's responsive utilities (`sm:`, `md:`, `lg:`) are the default tool; CSS modules used by the layout shell follow the same breakpoint scale.
- **Type safety end-to-end:** Prisma types → Zod schemas → Server Action inputs. No `any` in domain code.

## When to revisit

We graduate off SQLite / mock auth / no-CI when (and only when) a concrete need shows up — e.g. real deploy target, multiple concurrent writers, or actual user accounts. Until then, simpler is the feature.
