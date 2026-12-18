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

- Scripts live in `package.json`. `lint` rewrites files with `--fix`; `check:ci`
  is the non-mutating lint + test gate (the pre-commit hook and CI run it).
- Run the smallest relevant test while iterating.
- Run `npm run check:ci` before finishing shared infrastructure or changed behavior.
- Dependencies are managed with npm; update `package-lock.json` with `npm install`.
- Commits use Conventional Commits: `feat:`, `fix:`, `refactor:`, `test:`, `docs:`,
  `chore:`, `chore(deps):`, `ci:`. Keep commits to the message body; no co-author trailers.
- Use Windows paths in local tooling. Markdown links use forward slashes.

## Repository Layout

- Store IDs live in `src/store/types/index.js`.
- Design tokens live in `src/assets/base.css`.

## Architecture

- `src/main.js` bootstraps the app, Pinia, router, and i18n.
- Vue i18n uses `legacy: false`.
- Locale order is `localStorage.language`, then `en`, with `el` as fallback.
- Preserve `localStorage.language || 'en'`; it prevents browser-derived locale breaks.
- `src/App.vue` renders layout components unless `meta.hideLayout` is set.
- The loading store replaces `RouterView` while active.
- Keep routes public; authentication is not implemented.
- Theme state applies before mount, including layout-free routes.
- Analytics remains in `src/main.js`; keep analytics tags out of `index.html`.

## State Management

- Prefer setup-style Pinia stores.
- Register store IDs in `src/store/types/index.js`.
- Use `storeToRefs()` for reactive store state and getters.
- Call actions directly; do not destructure methods from reactive references.
- Keep stores domain-oriented and small.

## Coding and Vue

- JavaScript only; no TypeScript toolchain or JSDoc-only typing.
- Use relative imports; there is no `@/` alias.
- Formatting and naming follow `.editorconfig` and `eslint.config.js`.
- Name new or refactored reusable components with `defineOptions({ name: '...' })`.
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
- Build project accents from `--color-brand`; DaisyUI's `accent` variant
  (`COLOR_VARIANTS.accent` in `src/constants/index.js`) is reserved for buttons.
- Theme names are exactly `light` and `dark`.
- Use Tailwind's default sans font.
- Use `.app-link` for general links and `.active-route` for exact active routes.
- Prefer `max-w-4xl`, generous whitespace, and thin dividers.
- Reach for cards, shadows, badges, filled color blocks, and decorative number
  markers only when an existing component requires them.
- Use BaseFade for page-load transitions and honor `prefers-reduced-motion`.
- Keep motion to page load; skip per-section entrance animations.

## Testing

- Co-locate specs beside their source as `*.spec.js`.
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

### Add a Component

- Place it in `src/components/`.
- Define its name, runtime props, and explicit emits.
- Reuse design tokens and constants.
- Localize every user-visible or accessible string.

### Add a Store

- Register its ID in `src/store/types/index.js`.
- Implement a setup-style store.
- Use `storeToRefs()` in consuming components.

## Build and Deployment

- Vitest runs `vite.config.js` in test mode, so build-only plugins must skip in tests.
- Keep sitemap generation from writing `dist/` during tests.
- When domain settings change, update the sitemap host and canonical/OG URLs in
  `vite.config.js`, `index.html`, and `public/llms.txt` together.
- Stop a stale bundle-analyzer process before rebuilding if port 8888 is occupied.

## Project Skills

Project skills live in `.agents/skills/` and are the single source of truth.
Before starting a task, check the skill descriptions in `.agents/skills/*/SKILL.md`.
When one matches, read that `SKILL.md` in full and follow any supporting files
it references.
