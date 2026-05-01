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
