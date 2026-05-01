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

### 3. Lint + strict typecheck + tests clean

```sh
npm run lint
npx tsc --noEmit
npm test
```

- `npm run lint` exits 0 with no errors (warnings tolerated only if introduced by the `create-next-app` template itself; otherwise resolve).
- `npx tsc --noEmit` exits 0. `tsconfig.json` has `"strict": true`.
- `npm test` exits 0. Phase 0 ships a Layout-shell test suite under `tests/` (`Header`, `Footer`, `Main`, `Layout`), all green. Vitest also has `passWithNoTests: true` set so a future scenario where no specs match still exits cleanly.

### 4. Cross-browser + responsive smoke

Manually load `http://localhost:3000` in:

- Chrome (latest)
- Safari (latest)
- Firefox (latest)

In each browser, exercise three viewport widths (use devtools' device toolbar):

- **Mobile** ≈375px (iPhone SE / 12 mini width)
- **Tablet** ≈768px (iPad portrait)
- **Desktop** ≈1440px

At every browser × viewport combination:

- Page renders the placeholder copy.
- No horizontal scrollbar; no content clipped behind the viewport edge.
- Header sits at the top, footer pinned to the bottom (verify with the short content this phase ships).
- Header and footer padding visibly relaxes as the viewport widens (≥640px and ≥1024px breakpoints).
- No console errors in the browser devtools.

## Non-goals for this phase

These are explicitly **not** required to merge Phase 0 and should not block the PR:

- shadcn/ui components, brand colors, typography, or any design polish.
- Database, Prisma, migrations, seed scripts.
- Real routes beyond `/`.
- jsdom / Testing Library / browser-DOM tests. The Phase 0 suite tests the Layout shell via `react-dom/server` static rendering — no DOM environment, no extra deps. Browser-style tests can be introduced when a real client component needs them.
- Integration / E2E tooling (Playwright, Cypress) and CI workflows.
- Production build (`npm run build`) being green is *nice* but not required — Phase 0 only promises `dev`.

## Merge criteria

- All four acceptance checks above pass.
- Diff is limited to scaffold output + the four roadmap items in `requirements.md`. No unrelated additions.
- `specs/2026-05-01-project-scaffold/` exists with `requirements.md`, `plan.md`, `validation.md` and is committed on the branch.
