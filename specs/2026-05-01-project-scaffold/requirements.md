# Phase 0 — Project scaffold: Requirements

## Goal

Bootstrap the AgentClinic repository so a student can clone, run two commands, and see a working Next.js app rendering a placeholder home page. This phase is pure foundation — no clinic features, no styling beyond defaults.

## In scope

1. **Next.js scaffold via `create-next-app`**
   - Use `npx create-next-app@latest` with **npm** as the package manager.
   - Enable: TypeScript, App Router, Tailwind CSS, ESLint.
   - No `src/` indirection unless `create-next-app` defaults to it; accept the default and document.
   - Scaffold lands at the repo root (alongside existing `specs/`).

2. **Prettier + strict `tsconfig`**
   - Add Prettier with default config (`.prettierrc` empty object or minimal).
   - Tighten `tsconfig.json` so `compilerOptions.strict` is `true`. Keep other Next.js defaults.

3. **Health check route**
   - Replace the default `app/page.tsx` so `/` renders the literal text `AgentClinic — open soon`.
   - No layout changes beyond what `create-next-app` ships. No Tailwind styling work yet.

4. **Two-command promise verification**
   - From a clean state (no `node_modules`, no `.next`), `npm install && npm run dev` boots a working dev server on `localhost:3000` showing the health-check copy.

## Out of scope

- shadcn/ui install, brand tokens, layout chrome — Phase 1.
- Prisma, SQLite, any DB work — Phase 2.
- Marketing copy beyond the placeholder string — Phase 3.
- Auth, identity picker — Phase 5.
- CI, deploy — explicitly post-MVP per `tech-stack.md`.
- *Note:* Vitest as the validation test runner **is in scope** for Phase 0 (added late in the milestone — see `tech-stack.md`). Real tests start landing alongside the features they cover from Phase 4 onward.

## Decisions

- **npm over pnpm/yarn.** Per `tech-stack.md`: ships with Node, no extra global install.
- **App Router, not Pages Router.** Per `tech-stack.md` and `create-next-app` 2026 default.
- **Tailwind enabled at scaffold time** even though Phase 0 doesn't style anything — switching it on later means re-running scaffold or hand-wiring PostCSS, which is more friction than just accepting the default now.
- **Strict TypeScript.** Required by `tech-stack.md` ("Type safety end-to-end ... No `any` in domain code"). Turn it on at scaffold; don't try to retrofit later.
- **Prettier with defaults.** No custom config; the goal is "format on save works," not a style debate.
- **Vitest as the validation runner.** Single dependency, no jsdom / Testing Library yet — Phase 0 just wires up the runner so future phases can drop test files in without further plumbing. `npm test` must succeed on an empty test set (`passWithNoTests`) so CI-style checks don't fail before the first test lands.
- **Responsive shell from day one.** The Layout shell's CSS is mobile-first with `640px` / `1024px` breakpoints (matching `tech-stack.md`'s "Responsive by default" rule). Even though Phase 0's only content is a single placeholder line, the shell must already handle phone / tablet / desktop without horizontal scroll, so subsequent phases inherit a working responsive base instead of having to retrofit one.
- **One component per file in `components/`.** `Header`, `Main`, and `Footer` each live in their own file (`components/Header.tsx`, `components/Main.tsx`, `components/Footer.tsx`) rather than as nested exports inside `Layout.tsx`. Reason: each is independently importable and testable, IDE jump-to-definition lands on the component, and future swaps (e.g., a richer `Header`) won't churn `Layout.tsx`. `Layout.tsx` is the composition root and is the only file that imports all three together.

## Context

- Mission (`specs/mission.md`): the experience must "feel modern, attractive, and trustworthy in any current evergreen browser." Phase 0 doesn't deliver that, but it must not block it.
- Tech stack (`specs/tech-stack.md`): the two-command promise is the bar. Anything that breaks it is rejected.
- Roadmap (`specs/roadmap.md`): Phase 0 is the first of 17 phases. Subsequent phases assume this scaffold exists and the two-command promise holds.
