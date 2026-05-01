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
- 6.2 Add `components/Layout.module.css` with three classes (`.header`, `.main`, `.footer`) plus a wrapper class that pins the footer to the bottom (flex column, `min-height: 100vh`). Layout.tsx imports it as `import styles from "./Layout.module.css"` and applies the classes to the matching elements.
- 6.3 Update `app/layout.tsx` to wrap `{children}` in `<Layout>`. Remove the now-redundant `flex flex-col` body wrapper (Layout owns vertical structure).
- 6.4 Update `app/page.tsx` to return only the page content (the `AgentClinic — open soon` paragraph). Remove its inline `<main>` element — Layout's `<Main>` is the only `<main>` on the page.
- 6.5 Run `npm run lint` and `npx tsc --noEmit`; both pass. Boot `npm run dev` and confirm `/` still renders `AgentClinic — open soon`, with the header above and footer below.
