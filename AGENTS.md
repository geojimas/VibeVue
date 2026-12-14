# AGENTS.md

## Purpose

VibeVue is a Vue 3 + Vite single-page starter template. Prefer small, reusable,
accessible changes. Read `package.json` and `vite.config.js` when a task touches
the stack or build setup.

## Working Rules

- Inspect relevant source and tests before editing.
- Preserve unrelated work and make the smallest complete change.
- Follow existing architecture and naming patterns.
- Never introduce a framework or build tool without a clear requirement.
- Never commit secrets or `.env` values.
- Do not treat `dist/`, `dev-dist/`, `coverage/`, or `node_modules/` as source.
- Report failed verification explicitly.

## Environment and Commands

- Use the scripts in `package.json`; read it before install, lint, test, or build work.
- `lint` runs ESLint with `--fix`, so review its changes.
- `check` runs cache cleanup, lint, and tests.
- Run the smallest relevant test while iterating.
- Run `npm run check` before finishing shared infrastructure or changed behavior.
- Dependencies are managed with npm; update `package-lock.json` with `npm install`.
- Commits use Conventional Commits: `feat:`, `fix:`, `refactor:`, `test:`, `chore(deps):`.
- Do not add `Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>` to commits.
- `e2e/**` is excluded from Vitest.
- Use Windows paths in local tooling. Markdown links use forward slashes.

## Repository Layout

- Root: Vite configuration and `index.html`.
- `src/components/`: reusable components.
- `src/views/`: routed pages.
- `src/composables/`, `src/router/`, `src/store/`, `src/locales/`, `src/constants/`, and `src/assets/`.
- Store IDs live in `src/store/types/index.js`.
- Design tokens live in `src/assets/base.css`.
- Specs are co-located as `*.spec.js`.

## Architecture

- `src/main.js` bootstraps the app, Pinia, router, and i18n.
- Vue i18n uses `legacy: false`.
- Locale order is `localStorage.language`, then `en`, with `el` as fallback.
- Preserve `localStorage.language || 'en'`; it prevents browser-derived locale breaks.
- `src/App.vue` renders layout components unless `meta.hideLayout` is set.
- The loading store replaces `RouterView` while active.
- Do not add `meta.requiresAuth`; authentication is not implemented.
- Theme state applies before mount, including layout-free routes.
- Analytics remains in `src/main.js`; keep analytics tags out of `index.html`.

## State Management

- Prefer setup-style Pinia stores.
- Register store IDs in `src/store/types/index.js`.
- Use `storeToRefs()` for reactive store state and getters.
- Call actions directly; do not destructure methods from reactive references.
- Keep stores domain-oriented and small.

## Coding and Vue

- Vue 3 uses `<script setup>` and Composition API.
- JavaScript only; no TypeScript toolchain or JSDoc-only typing.
- Use 2-space indentation and LF line endings.
- Use `const` unless reassignment is required.
- Use relative imports; there is no `@/` alias.
- Follow `eslint.config.js` for formatting and naming.
- Name reusable components with `defineOptions({ name: '...' })`.
- Use `defineAsyncComponent()` for heavy or below-the-fold children.
- Keep routes lazy.
- Repeated values belong in `src/constants/index.js`.

## Localization

- Localize user-visible and accessibility text with `$t('group.key')`.
- Add matching keys to `src/locales/localesEN.js` and `src/locales/localesEL.js`.
- Keep locale object structures identical.
- Localize labels, titles, placeholders, status text, and empty/error text.
- Use `AVAILABLE_LANGUAGES` and `LANGUAGES` for supported choices.
- For structured arrays, use `$tm(...)` and `rt()` in a dedicated renderer.
- Keep home content locale/view-driven, outside card-data or `PageContent.vue` shapes.

## Design System

- Reuse `--color-canvas`, `--color-ink`, `--color-muted`, `--color-line`, and `--color-brand`.
- Do not use `--color-accent` for project accents.
- Theme names are exactly `light` and `dark`.
- Use Tailwind's default sans font.
- Use `.app-link` for general links and `.active-route` for exact active routes.
- Prefer `max-w-4xl`, generous whitespace, and thin dividers.
- Avoid cards, shadows, badges, filled color blocks, and decorative number markers
  unless an existing component requires them.
- Use BaseFade for page-load transitions and honor `prefers-reduced-motion`.
- Avoid per-section entrance animations.

## Testing

- Explicitly import `describe`, `test`, and `expect` from Vitest.
- Mount components with `@vue/test-utils`.
- Create fresh Pinia and i18n plugins for each test.
- Use `legacy: false`, `locale: 'en'`, `fallbackLocale: 'el'`, and test messages.
- Clear `localStorage`, reset Pinia, and remove `data-theme` in `beforeEach`.
- Await `vi.dynamicImportSettled()` for async children.
- Use memory history and `await router.isReady()` for RouterLink tests.
- Assert behavior, rendered text/classes, and emitted events.
- Add focused tests only for behavior introduced or corrected.

## Common Tasks

### Add a Page

- Create a focused `<script setup>` view in `src/views/`.
- Register a lazy route with a unique name in `src/router/index.js`.
- Set `meta.hideLayout: true` only for layout-free pages.
- Add matching English and Greek keys.
- Add a co-located spec for meaningful behavior.

### Add a Component

- Place it in `src/components/`.
- Define its name, runtime props, and explicit emits.
- Reuse design tokens and constants.
- Add a co-located `*.spec.js`.
- Localize every user-visible or accessible string.

### Add a Store

- Register its ID in `src/store/types/index.js`.
- Implement a setup-style store.
- Co-locate a spec covering initial state and actions.
- Use `storeToRefs()` in consuming components.

## Build and Deployment

- Vitest runs `vite.config.js` in test mode, so build-only plugins must skip in tests.
- Keep sitemap generation from writing `dist/` during tests.
- When domain settings change, update the sitemap host and canonical/OG URLs in
  `vite.config.js`, `index.html`, and `public/llms.txt` together.
- Stop a stale bundle-analyzer process before rebuilding if port 8888 is occupied.

## Project Skills

Project skills live in `.agents/skills/` and are the single source of truth.
Before starting a task, scan their `SKILL.md` files. If a skill matches, read it
fully and follow its supporting files.

The available project skills are:

- `caveman-review`
- `diagnosing-bugs`
- `frontend-design`
- `web-design-guidelines`
