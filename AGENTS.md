# AGENTS.md

## Purpose

This repository is an AI-agent and contributor guide for **VibeVue**, a Vue 3 + Vite
single-page starter template. Use these instructions for implementation, review,
debugging, testing, documentation, and maintenance work.

VibeVue uses plain JavaScript, Vue 3 `<script setup>` components, Pinia, Vue Router,
vue-i18n, Tailwind CSS v4, DaisyUI 5, Vitest, ESLint, PWA support, and Vercel deployment.
It is a template: favor small, reusable, accessible patterns over task-specific hacks.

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

## Environment

- Node.js >= 22
- npm >= 9
- Plain JavaScript: no TypeScript or type-check step
- Windows-style paths are used by local tooling; use forward slashes only for
  Markdown links and web paths
- Dependencies are installed with npm. Update `package-lock.json` when changing
  dependencies; do not hand-edit lockfiles

## Essential Commands

| Command | Purpose |
| --- | --- |
| `npm install` | Install dependencies and prepare Husky |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run build:prod` | Create a production-mode build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint with fixes |
| `npm run tests` | Run the complete Vitest suite once |
| `npm run tests:coverage` | Run tests with V8 coverage |
| `npm run tests:clearCache` | Clear the Vitest cache |
| `npm run check` | Clear cache, lint with fixes, and run all tests |

Run the smallest relevant test or lint command for iterative work. Before finishing,
run `npm run check` for changed application behavior or shared infrastructure.
There is no end-to-end suite; `e2e/**` is excluded from Vitest configuration.

The pre-commit hook runs the full check and may modify files. Commit messages must
follow Conventional Commits: `feat:`, `fix:`, `refactor:`, `test:`, or `chore(deps):`.

## Repository Map

```text
index.html                 App shell and SEO/PWA metadata
vite.config.js             Vite plugins and production integrations
vitest.config.js           Vitest/jsdom configuration
eslint.config.js           Vue and JavaScript lint rules
vercel.json                SPA rewrite rules
public/                    Copied static assets
src/
  main.js                  App bootstrap, Pinia, router, i18n, analytics
  App.vue                  Shared layout, loading state, and RouterView
  assets/base.css          Tailwind/DaisyUI setup and design tokens
  assets/                  Inline SVG and local visual assets
  components/              Reusable Vue components
  composables/             Reusable Composition API helpers
  constants/index.js       Shared names and enumerations
  locales/                 English and Greek translations
  router/index.js          Routes and navigation guards
  store/                   Pinia stores and store IDs
  views/                   Route-level components
```

Specs are co-located with source files using `*.spec.js`.

## Runtime Architecture

- `src/main.js` creates the app, Pinia, router, and i18n.
- `vue-i18n` uses `legacy: false`.
- The locale comes from `localStorage.lang`; default to `en`, with `el` as fallback.
- Pinia is installed before the router and i18n are mounted.
- `src/App.vue` renders header and footer unless `meta.hideLayout` is set.
- The loading store replaces `RouterView` while loading is active.
- Routes are lazy-loaded. General navigation links use `.app-link`; exact active
  routes use `.active-route`.
- `meta.requiresAuth` is not implemented. It currently blocks navigation and must
  not be used until real authentication is added.
- The theme is applied before mount so it also works on layout-free routes.
- Simple Analytics loads only outside localhost and when Do Not Track is off.
  Do not add analytics tags directly to `index.html`.

## State Management

- Store IDs live in `src/store/types/index.js`.
- Prefer setup-style stores for new state:
  `defineStore(StoreTypes.NAME, () => { ... })`.
- Use `storeToRefs()` when components consume reactive state or getters.
- Call Pinia actions directly; do not destructure methods from reactive references.
- Keep stores small and domain-oriented.
- Router guards may use stores after Pinia is installed by `src/main.js`.

## Coding Standards

- Use Vue 3 `<script setup>` and the Composition API.
- Use Plain JavaScript; do not add JSDoc-only typing or a TypeScript toolchain.
- Use 2-space indentation, LF line endings, single quotes, no semicolons, and
  `===`/`!==`.
- Use `const` by default and `let` only when reassignment is required; never use `var`.
- Add spaces inside object braces and only add trailing commas to multiline values.
- Import Vue APIs from `vue`, router APIs from `vue-router`, and i18n APIs directly
  from `vue-i18n`.
- There is no `@/` alias; use relative imports.
- Use PascalCase component tags in templates and kebab-case HTML attributes.
- Declare emits with `defineEmits`; document runtime props with `defineProps`.
- Use `defineOptions({ name: '...' })` for reusable components.
- Keep components focused. Move repeated values to `src/constants/index.js`.
- Use `defineAsyncComponent()` for heavy or below-the-fold children. Routes remain lazy.

Run ESLint rather than assuming style. The lint task can change staged and unstaged
files with `--fix`, so review the resulting diff.

## Localization

User-visible text and accessibility strings must be localized.

- Templates use `$t('group.key')`.
- Add every key to both `src/locales/localesEN.js` and `src/locales/localesEL.js`.
- Keep the locale object structure identical.
- Localize `aria-label`, title, placeholder, status, and empty/error text too.
- For structured arrays, use `$tm(...)` and `rt()` in a dedicated renderer.
- Use `AVAILABLE_LANGUAGES` and `LANGUAGES` for supported language choices.
- Persist language changes as `localStorage.lang`.

Do not reintroduce removed `home.content` card data or `PageContent.vue`.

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

- Vite configuration exports a function and Vitest invokes it in test mode.
- Set `VITE_SKIP_BUILD_PLUGINS=true` to skip optional build plugins during tests.
- PWA registration uses `autoUpdate`.
- The sitemap host and canonical/OG URLs are tied to the production domain.
  If the domain changes, update `vite.config.js`, `index.html`, and
  `public/llms.txt` together.
- `npm run build` can start a bundle-analyzer process on port 8888. Stop an existing
  stale analyzer process before rebuilding if the port is occupied.
- `vercel.json` rewrites SPA paths to `index.html`.

## Project-Local Skills

Keep skills project-local under `.agents/skills/` and commit them with `skills-lock.json`.
Never install skills into the user profile.

```bash
npx skills add <source> --skill <name> -a opencode -y
```
