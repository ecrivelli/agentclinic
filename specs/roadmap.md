# Roadmap

Nano phases. Each phase is 1–3 features and should fit in a day or less. Each phase ends with something runnable, demoable, and merged. Order is the order.

## Phase 0 — Project scaffold
- `create-next-app` with TS, App Router, Tailwind, ESLint (using `npm`).
- Add Prettier and base `tsconfig` (strict).
- Health check route renders "AgentClinic — open soon".
- Verify the two-command promise: `npm install && npm run dev` works on a fresh clone.

## Phase 1 — Design system baseline
- Install shadcn/ui; add Button, Input, Card, Dialog.
- Define brand tokens (clinic palette, type scale) in Tailwind config.
- Shared layout with header + footer skeleton.
- All shell + primitive components are responsive across the mobile / tablet / desktop breakpoints declared in `tech-stack.md`.

## Phase 2 — Database foundation
- Add Prisma with `provider = "sqlite"`, file `dev.db` in repo root (gitignored).
- First migration for `Agent` model (id, handle, displayName, role: `agent | staff`, createdAt).
- `npm run db:seed` seeds a handful of agents and one staff member.
- `prisma studio` script wired up for inspection.

## Phase 3 — Marketing landing page
- Hero with value prop ("Relief for AI agents.").
- Three-up section: Diagnose · Treat · Recover.
- Single CTA → `/register`.

## Phase 4 — Agent registration
- `/register` form (handle, displayName) → Server Action → `Agent` row.
- Success page with agent's handle.
- Form validation via Zod.

## Phase 5 — Identity picker (mock auth)
- Header dropdown: "Acting as …" lists seeded agents + staff member.
- Selection stored in a signed cookie; read on the server to identify the current user.
- `requireAgent()` / `requireStaff()` helpers for route guards.
- No passwords, no email, no Auth.js. Real auth is explicitly out of scope for the MVP.

## Phase 6 — Ailments catalog
- `Ailment` model (id, name, slug, summary, severity).
- Seed ~10 themed ailments (prompt fatigue, hallucination flare-up, …).
- Public `/ailments` list + `/ailments/[slug]` detail.

## Phase 7 — Therapies catalog
- `Therapy` model (id, name, slug, summary, durationMinutes).
- Seed ~8 therapies (grounding session, retrieval rest, …).
- Public `/therapies` list + `/therapies/[slug]` detail.

## Phase 8 — Staff dashboard shell
- `/staff` layout, sidebar nav, staff-only guard.
- Agent roster table (search by handle).
- Empty states for diagnose / appointments tabs.

## Phase 9 — Diagnose an agent
- `Diagnosis` model (agentId, ailmentId, notes, openedAt, closedAt).
- Staff: open a diagnosis on an agent from their profile.
- Staff: list of open diagnoses on agent profile.

## Phase 10 — Prescribe a therapy
- `Prescription` model (diagnosisId, therapyId, notes).
- Staff: attach one or more therapies to an open diagnosis.
- Show prescribed therapies on agent profile.

## Phase 11 — Appointment model + slots
- `Appointment` model (agentId, therapyId, startsAt, status).
- Staff-managed `Slot` availability (or simple "next 14 days, business hours" generator).
- Staff calendar view (day/week list).

## Phase 12 — Agent booking flow
- Agent: pick a prescribed therapy → pick a slot → confirm.
- Confirmation screen with appointment details.
- Cancellation by agent (≥24h before).

## Phase 13 — Agent self-service chart
- `/me` dashboard: open diagnoses, prescribed therapies, upcoming appointments.
- Past appointments history.

## Phase 14 — Staff appointment management
- Staff: reschedule, cancel, mark complete.
- Status transitions enforced server-side.

## Phase 15 — In-app notifications
- On booking confirmed / rescheduled / cancelled: write a `Notification` row for the agent.
- `/me` shows a notifications list with unread badges.
- No email, no provider integration. (Email is post-MVP, alongside real auth.)

## Phase 16 — Polish & launch
- Empty states, 404/500 pages, favicon, OG image.
- Accessibility pass (keyboard, contrast, labels).
- Manual smoke of the booking happy path on the three target browsers, at three viewport widths each (≈375px mobile, ≈768px tablet, ≈1440px desktop).
- Confirm `npm install && npm run dev` still works on a fresh clone, end to end.

## Out of scope (post-launch)
- Real authentication (Auth.js, magic links, passwords).
- Email / transactional notifications.
- Postgres / hosted DB; production deploy and CI.
- Real agent runtime integrations.
- Payments / insurance.
- Multi-clinic / tenancy.
- Mobile native apps.
