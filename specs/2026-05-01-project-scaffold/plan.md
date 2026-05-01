# Phase 0 — Project scaffold: Plan

Task groups mirror the roadmap bullets 1:1. Each group ends with something verifiable.

## 1. Scaffold Next.js app

- 1.1 Run `npx create-next-app@latest .` at the repo root with: TypeScript, App Router, Tailwind, ESLint, npm. Decline `src/` only if prompted (accept default otherwise).
- 1.2 Confirm scaffold did not clobber `specs/`, `.git/`, or `CLAUDE.md` files. Resolve any conflicts by keeping the spec files.
- 1.3 Verify `package.json` has `dev`, `build`, `start`, `lint` scripts and Next.js 15+ as a dependency.
- 1.4 Run `npm run dev` once and confirm the default Next.js page loads at `localhost:3000`.

## 2. Add Prettier + strict tsconfig

- 2.1 `npm install --save-dev prettier`.
- 2.2 Add `.prettierrc` (minimal: `{}`) and `.prettierignore` (at minimum: `.next`, `node_modules`, `dev.db`).
- 2.3 Add a `format` script to `package.json`: `"format": "prettier --write ."`.
- 2.4 Open `tsconfig.json`; confirm `compilerOptions.strict` is `true` (it is by `create-next-app` default). Leave other Next.js defaults alone.
- 2.5 Run `npx tsc --noEmit` and confirm a clean compile.

## 3. Health check route

- 3.1 Edit `app/page.tsx`: replace the boilerplate body with a minimal component that renders the text `AgentClinic — open soon`.
- 3.2 Remove any unused imports / image assets the boilerplate left behind so `npm run lint` stays clean.
- 3.3 Reload `localhost:3000` and visually confirm the new copy renders.

## 4. Verify two-command promise

- 4.1 Stop the dev server. Delete `node_modules` and `.next`.
- 4.2 Run `npm install && npm run dev` from a clean shell.
- 4.3 Confirm dev server boots without errors and `/` still shows `AgentClinic — open soon`.
- 4.4 Run `npm run lint` and `npx tsc --noEmit`; both pass.
- 4.5 Spot-check `localhost:3000` in Chrome, Safari, and Firefox.

## 5. Land

- 5.1 Review `git status`; ensure `node_modules`, `.next`, and `dev.db` are gitignored (defaults from scaffold + manual add for `dev.db`).
- 5.2 Commit on branch `2026-05-01-project-scaffold`.
- 5.3 Open PR against `main` referencing `specs/2026-05-01-project-scaffold/`.

## 6. Layout shell

Goal: introduce a reusable `<Layout>` component composed of three subcomponents (`<Header>`, `<Main>`, `<Footer>`) with its own CSS module so future pages render inside a consistent shell.

- 6.1 Create a `components/` directory at the repo root. Add four files — one component per file, no co-located definitions:
  - `components/Header.tsx` — server component, renders `<header>` with the site name. Default export, no other components in this file.
  - `components/Footer.tsx` — server component, renders `<footer>` with a copyright line. Default export, no other components in this file.
  - `components/Main.tsx` — server component, renders `<main>` and forwards `children`. Default export, no other components in this file.
  - `components/Layout.tsx` — server component, composes `<Header />`, `<Main>{children}</Main>`, `<Footer />`. Imports the three subcomponents from their own files and the CSS module described below. This is the only file that depends on all three.
- 6.2 Add `components/Layout.module.css` with four classes (`.shell`, `.header`, `.main`, `.footer`):
  - `.shell` pins the footer to the bottom (flex column, `min-height: 100svh`).
  - `.main` constrains content to `max-width: 64rem` and centers it with `margin-inline: auto` so wide screens don't stretch text edge-to-edge.
  - **Mobile-first responsive padding:** base padding targets a ~375px viewport; `@media (min-width: 640px)` and `@media (min-width: 1024px)` queries scale padding up. No fixed pixel layouts, no horizontal scroll at any width.
  - Layout.tsx imports the module as `import styles from "./Layout.module.css"` and applies the four classes to the matching elements.
- 6.3 Update `app/layout.tsx` to wrap `{children}` in `<Layout>`. Remove the now-redundant `flex flex-col` body wrapper (Layout owns vertical structure).
- 6.4 Update `app/page.tsx` to return only the page content (the `AgentClinic — open soon` paragraph). Remove its inline `<main>` element — Layout's `<Main>` is the only `<main>` on the page.
- 6.5 Run `npm run lint` and `npx tsc --noEmit`; both pass. Boot `npm run dev` and confirm `/` still renders `AgentClinic — open soon`, with the header above and footer below.

## 7. Wire up Vitest (validation runner)

Goal: install Vitest and add an `npm test` command so the project has a working validation suite from Phase 0 onward.

- 7.1 `npm install --save-dev vitest`.
- 7.2 Add a `test` script to `package.json`: `"test": "vitest"`. Default invocation runs in watch mode locally and one-shot in CI.
- 7.3 Add `vitest.config.ts` at the repo root with:
  - `passWithNoTests: true` (so a future scenario where no specs match still exits 0).
  - An `@/*` resolve alias matching `tsconfig.json`'s `paths`, so tests can import from `@/components/...` the same way the app does.
- 7.4 Run `npm test` and confirm it exits 0.
- 7.5 Update `tech-stack.md` "What's in" table to add a Tests row pointing at Vitest, and remove Vitest from the "What's deliberately out" list (Playwright + GitHub Actions CI stay out).

## 8. Layout shell test suite

Goal: lock the Layout shell behaviour in tests so future component churn doesn't silently regress the page structure.

- 8.1 Add `tests/` at the repo root (Vitest's default include pattern picks up `**/*.test.tsx`).
- 8.2 Use `react-dom/server`'s `renderToStaticMarkup` to render each component to an HTML string. **No** `jsdom`, **no** `@testing-library/react`, **no** `happy-dom` — these components are server components and don't need a DOM environment. This keeps Phase 0's dependency surface minimal and matches the "validation runner" framing.
- 8.3 Write four test files, one per component, asserting the contract each file already documents:
  - `tests/Header.test.tsx` — renders `<header>`, contains the site name, forwards `className`.
  - `tests/Footer.test.tsx` — renders `<footer>`, includes the current year next to the site name, forwards `className`.
  - `tests/Main.test.tsx` — renders `<main>` wrapping its children, forwards `className`.
  - `tests/Layout.test.tsx` — header → main → footer order, children land inside `<main>`, exactly one of each landmark.
- 8.4 Run `npm test`; all suites pass. Run `npm run lint` and `npx tsc --noEmit`; both still clean.
