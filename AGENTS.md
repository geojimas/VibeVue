# AGENTS.md

VibeVue is a Vue 3 + Vite SPA starter. Small, reusable, accessible changes only.

## Rules

- JavaScript only, relative imports.
- Stay on the existing framework and build tooling; add new frameworks/build tools only with a clear requirement.
- Secrets stay out of source and commits.
- Commits: Conventional Commits (`type(scope)?: summary`, e.g. `feat:`, `fix:`, `docs:`, `chore(deps):`, `ci:`); no co-author trailers.
- Report failed verification explicitly.

## Commands

- Scripts live in `package.json`. Run `npm run check:ci` before finishing shared infra or changed behavior (pre-commit + CI).
- Native Git pre-commit hook (`.githooks/pre-commit`): if a commit doesn't trigger it, run `npm run prepare`; mechanics in `docs/conventions.md` → Build.
- npm for deps; update `package-lock.json` with `npm install`.
- Windows paths locally; forward slashes in Markdown links.

## Layout

- Store IDs: `src/store/types/index.js`
- Design tokens: `src/assets/base.css`

## Architecture

- `src/main.js` boots app, Pinia, router, i18n (`legacy: false`). Locale: preserve `localStorage.language || 'en'` (`en` → `el` fallback).
- `App.vue` renders layout unless `meta.hideLayout`; the loading store replaces `RouterView` while active.
- Routes are public: leave `meta.requiresAuth` unset — the guard in `src/router/index.js` blocks flagged routes.
- Theme is applied before mount; analytics live in `src/main.js` only.

## Branch reference

Read the matching section of `docs/conventions.md` when a task touches: styles/theme/design → Design; components/state/locales → Vue and state / Localization; tests → Testing; build/hooks/install/sitemap/analyzer → Build. Reviewer judgement calls live in `CODING_STANDARDS.md`.

## Common Tasks

- **Page:** `src/views/` `<script setup>` view + lazy route (unique name) + EN/EL keys. `meta.hideLayout: true` only for layout-free.
- **Component:** `src/components/`; name, props, emits; localize strings.
- **Store:** register ID in `src/store/types/index.js`; setup-style.

## Skills

Project skills live in `.agents/skills/<id>/SKILL.md` (tracked by `skills-lock.json`). Load the matching skill before acting; do not wait for the user to name it. When the harness does not advertise it, read `.agents/skills/<id>/SKILL.md` directly (and files it references, relative to that directory).

| User asks | Load |
| --- | --- |
| Review a diff, PR, or component change before merge | `code-review` |
| Debug a bug, error, failing test, regression, or slow behavior | `diagnosing-bugs` |
| Create or reshape a page, component, layout, theme, or visual style | `frontend-design` |
| Audit existing UI for accessibility, UX, or best-practice issues | `web-design-guidelines` |
