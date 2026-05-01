# Phase 0 — Project scaffold: Validation

Phase 0 ships when **all** of the following hold on the `2026-05-01-project-scaffold` branch from a clean checkout.

## Acceptance checks

### 1. Two-command promise (headline)

From a fresh clone (or after `rm -rf node_modules .next`):

```sh
npm install
npm run dev
```

- `npm install` completes with no errors (warnings about peer ranges are acceptable).
- `npm run dev` boots a Next.js dev server and prints a `localhost:3000` URL.
- No unhandled errors in the terminal during boot or first request.

### 2. Health check route

- Visit `http://localhost:3000` in a browser.
- Page renders the literal text `AgentClinic — open soon` (em-dash, exactly as specified).
- No console errors in the browser devtools.

### 3. Lint + strict typecheck clean

```sh
npm run lint
npx tsc --noEmit
```

- `npm run lint` exits 0 with no errors (warnings tolerated only if introduced by the `create-next-app` template itself; otherwise resolve).
- `npx tsc --noEmit` exits 0. `tsconfig.json` has `"strict": true`.

### 4. Cross-browser smoke

Manually load `http://localhost:3000` in:

- Chrome (latest)
- Safari (latest)
- Firefox (latest)

In each: page renders the placeholder copy, no console errors, no obvious layout breakage.

## Non-goals for this phase

These are explicitly **not** required to merge Phase 0 and should not block the PR:

- shadcn/ui components, brand colors, typography, or any design polish.
- Database, Prisma, migrations, seed scripts.
- Real routes beyond `/`.
- Tests (unit, integration, E2E) or CI workflows.
- Production build (`npm run build`) being green is *nice* but not required — Phase 0 only promises `dev`.

## Merge criteria

- All four acceptance checks above pass.
- Diff is limited to scaffold output + the four roadmap items in `requirements.md`. No unrelated additions.
- `specs/2026-05-01-project-scaffold/` exists with `requirements.md`, `plan.md`, `validation.md` and is committed on the branch.
