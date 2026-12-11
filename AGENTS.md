# AGENTS.md

## Purpose

This repository is an AI-agent and contributor guide for **VibeVue**, a Vue 3 + Vite
single-page starter template. Use these instructions for implementation, review,
debugging, testing, documentation, and maintenance work.

It is a template: favor small, reusable, accessible patterns over task-specific hacks.
The stack lives in `package.json`/`vite.config.js` — read those when a task touches it.

## Operating Rules

1. Inspect the relevant code and existing tests before editing.
2. Preserve unrelated work; do not revert, stage, or reset changes you did not make.
3. Make the smallest complete change that satisfies the request.
4. Follow existing architecture and naming patterns; do not introduce a framework,
   state library, styling system, or build tool without a clear requirement.
5. Keep `AGENTS.md`, README instructions, and implementation comments accurate.
6. Never commit secrets or `.env` values. Generated directories are not source:
   `dist/`, `dev-dist/`, `coverage/`, and `node_modules/`.
7. Report failed verification explicitly. Do not claim success when lint or tests fail.

## Environment & Commands

- Versions and scripts live in `package.json` (`engines`, `scripts`) — load it before
  install/run/test/build work. Non-obvious entries: `lint` runs ESLint `--fix`
  (rewrites files — review the diff), `check` = clear cache + lint + tests.
- Run the smallest relevant command while iterating; run `npm run check` before
  finishing changed behavior or shared infrastructure.
- No end-to-end suite: `e2e/**` is excluded in `vitest.config.js`.
- Windows-style paths in local tooling; forward slashes only in Markdown links and
  web paths.
- Dependencies via npm only: regenerate `package-lock.json` with `npm install`,
  never hand-edit it.
- Pre-commit runs the full check and may modify files. Commits follow Conventional
  Commits: `feat:`, `fix:`, `refactor:`, `test:`, `chore(deps):`.

## Repository Map

Standard Vite layout: configs and `index.html` at the root; `src/` holds
`components/`, `views/`, `composables/`, `locales/`, `router/`, `store/`,
`constants/`, and `assets/`. List the directory when navigating — the placements
an agent cannot guess are stated where they bite: store IDs in
`src/store/types/index.js` (State Management), design tokens in
`src/assets/base.css` (Design System). Specs are co-located beside source as
`*.spec.js`.

## Runtime Architecture

- Bootstrap order lives in `src/main.js` (app → Pinia → router/i18n) and
  `legacy: false` for vue-i18n — read it before touching startup.
- Locale: `localStorage.language`, defaulting to `en` with `el` fallback. The
  `|| 'en'` default is load-bearing (a first visit otherwise yields a
  browser-derived locale that breaks the language toggle).
- `src/App.vue` renders header/footer unless `meta.hideLayout` is set; the loading
  store replaces `RouterView` while active.
- Leave `meta.requiresAuth` unset: it is unimplemented and blocks navigation
  outright until real authentication exists.
- Theme applies before mount so layout-free routes keep it; analytics lives in
  `src/main.js` (localhost/Do-Not-Track guarded) — keep tags out of `index.html`.

## State Management

- Store IDs live in `src/store/types/index.js`.
- Prefer setup-style stores for new state:
  `defineStore(StoreTypes.NAME, () => { ... })`.
- Use `storeToRefs()` when components consume reactive state or getters.
- Call Pinia actions directly; do not destructure methods from reactive references.
- Keep stores small and domain-oriented.
- Router guards may use stores after Pinia is installed by `src/main.js`.

## Coding Standards

Style's source of truth is `eslint.config.js` (quotes, semicolons, spacing,
casing, props/emits declarations) — run ESLint rather than restating it here.
The conventions ESLint cannot enforce:

- Vue 3 `<script setup>` + Composition API, plain JavaScript throughout: no
  TypeScript toolchain, no JSDoc-only typing.
- 2-space indentation, LF endings; `const` by default, `let` only on reassignment.
- Relative imports only: there is no `@/` alias.
- Name reusable components via `defineOptions({ name: '...' })`.
- Keep components focused; repeated values/constants go to
  `src/constants/index.js`.
- `defineAsyncComponent()` for heavy or below-the-fold children; routes stay lazy.

## Localization

User-visible text and accessibility strings must be localized.

- Templates use `$t('group.key')`.
- Add every key to both `src/locales/localesEN.js` and `src/locales/localesEL.js`.
- Keep the locale object structure identical.
- Localize `aria-label`, title, placeholder, status, and empty/error text too.
- For structured arrays, use `$tm(...)` and `rt()` in a dedicated renderer.
- Use `AVAILABLE_LANGUAGES` and `LANGUAGES` for supported language choices.
- Home content is locale/view-driven; keep it out of card-data/`PageContent.vue` shapes.

## Design System

The restrained design system is in `src/assets/base.css`.

- Reuse `--color-canvas`, `--color-ink`, `--color-muted`, `--color-line`, and
  `--color-brand`.
- Do not use `--color-accent` for project accents; DaisyUI owns that variable.
- Theme names are exactly `light` and `dark`.
- Use Tailwind's default sans font. Do not introduce display fonts, stretched text,
  or wide letter spacing.
- Use `.app-link` for general RouterLinks and `.active-route` for exact active routes.
- Prefer the centered `max-w-4xl` layout, generous whitespace, and thin dividers.
- Avoid cards, shadows, badges, filled color blocks, and decorative number markers
  unless an existing component explicitly requires them.
- Use BaseFade for the short page-load fade and honor `prefers-reduced-motion`.
- Do not add per-section entrance animations.
- Keep scoped CSS exceptional and keep DaisyUI usage consistent with existing
  modal, button, and loading components.

## Testing

- Import `describe`, `test`, and `expect` explicitly from `vitest`.
- Mount components with `@vue/test-utils`.
- Provide fresh Pinia and i18n plugins through `global.plugins`.
- Use `createI18n({ legacy: false, locale: 'en', fallbackLocale: 'el', messages: ... })`
  for localized component tests.
- Clear `localStorage`, reset Pinia, and remove `data-theme` in `beforeEach`.
- Components with async children require `await vi.dynamicImportSettled()`.
- RouterLink tests require memory-history router setup and `await router.isReady()`.
- Assert behavior, rendered text/classes, and emitted events rather than internals.
- Add focused tests only for behavior introduced or corrected by the change.

## Common Tasks

Done means: the piece works end-to-end (route or UI), both locales carry every
string it renders, and its co-located spec passes under `npm run tests`.

### Add a Page

1. Create a focused `<script setup>` view in `src/views/`.
2. Register a unique route name and lazy component in `src/router/index.js`.
3. Set `meta.hideLayout: true` only for a layout-free page.
4. Add English and Greek keys with the same structure.
5. Add a co-located spec for meaningful page behavior.

### Add a Component

1. Create the component in `src/components/`.
2. Define component name, runtime props, and explicit emits where needed.
3. Reuse design tokens and shared constants.
4. Add a co-located `*.spec.js`.
5. Localize every user-visible or accessible string.

### Add a Store

1. Register the store ID in `src/store/types/index.js`.
2. Implement a setup-style store.
3. Co-locate a spec covering initial state and actions.
4. Use `storeToRefs()` in consuming components.

## Build and Deployment

- Vitest invokes `vite.config.js` in test mode, so build-only plugins (Tailwind,
  analyzer, PWA, sitemap) skip automatically there — keep them skipped (sitemap
  writes to `dist/` on close and crashes the test run without one).
- Domain-coupled files travel together: sitemap host, canonical/OG URLs live in
  `vite.config.js`, `index.html`, and `public/llms.txt` — change all three or none.
- `npm run build` can leave a bundle-analyzer process on port 8888; stop a stale
  one before rebuilding when the port is occupied.

## Project-Local Skills

Project skills live in `.agents/skills/` — that is the single source of truth
for every agent. Never copy them to `.claude/skills/`. Claude Code is
redirected to `.agents/skills/` by `.claude/rules/skills.md` (repo rules are
loaded every session), so there is no junction or duplicate tree under
`.claude/`.

Before starting a task, scan `.agents/skills/*/SKILL.md` (name and description).
If a skill matches the task, read its full `SKILL.md` before acting and follow
it, including any supporting files it references relative to its own directory.
If none matches, proceed without a skill.

When installing or adding a skill: keep it project-local under `.agents/skills/`
and commit it with `skills-lock.json` — the user profile is never the target.

```bash
npx skills add <source> --skill <name> -a opencode -y
```
