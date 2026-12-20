# AGENTS.md

VibeVue is a Vue 3 + Vite SPA starter. Small, reusable, accessible changes only.

## Rules

- Inspect source and tests before editing; preserve unrelated work and keep changes minimal.
- Follow existing architecture and naming patterns.
- No new frameworks/build tools without a clear requirement.
- No secrets or `.env` values.
- `dist/`, `dev-dist/`, `coverage/`, `node_modules/` are not source.
- Report failed verification explicitly.
- Commits: Conventional Commits (`type(scope)?: summary`, e.g. `feat:`, `fix:`, `docs:`, `chore(deps):`, `ci:`); no co-author trailers.

## Commands

- `lint` = `eslint . --fix`; `check:ci` = `tests:clearCache && lint:check && tests` (pre-commit + CI).
- Run `npm run check:ci` before finishing shared infra or changed behavior.
- npm for deps; update `package-lock.json` with `npm install`.
- Windows paths locally; forward slashes in Markdown links.

## Layout

- Store IDs: `src/store/types/index.js`
- Design tokens: `src/assets/base.css`

## Architecture

- `src/main.js` boots app, Pinia, router, i18n (`legacy: false`).
- Locale: `localStorage.language` → `en` → `el` fallback. Preserve `localStorage.language || 'en'`.
- `App.vue` renders layout unless `meta.hideLayout`.
- Loading store replaces `RouterView` while active.
- Routes public; no auth. Leave `meta.requiresAuth` unset — the guard in `src/router/index.js` blocks flagged routes.
- Theme applied before mount.
- Analytics in `src/main.js` only — no analytics tags in `index.html`.

## State

- Setup-style Pinia stores; register IDs in `src/store/types/index.js`.
- `storeToRefs()` for state/getters; call actions directly.

## Vue

- JavaScript only; relative imports (no `@/`).
- `defineOptions({ name: '...' })` on reusable components.
- `defineAsyncComponent()` for heavy/below-the-fold children; lazy routes.
- Repeated values in `src/constants/index.js`.

## Localization

- `$t('group.key')` for user-visible/accessible text.
- Matching keys in `localesEN.js` and `localesEL.js`; identical structures.
- `AVAILABLE_LANGUAGES` / `LANGUAGES` for choices; `$tm()`/`rt()` for arrays.

## Design

- Tokens: `--color-canvas`, `--color-ink`, `--color-muted`, `--color-line`, `--color-brand`.
- Build accents from `--color-brand`; DaisyUI `COLOR_VARIANTS.accent` is for buttons only.
- Themes exactly `light`/`dark`; Tailwind sans font.
- `.app-link` links, `.active-route` exact routes; `max-w-4xl`, thin dividers.
- Use cards, shadows, badges, filled blocks, and decorative markers only when an existing component already uses them.
- `BaseFade` for page-load transitions; honor `prefers-reduced-motion`; keep motion to page load.

## Testing

- `*.spec.js` beside source; `describe`/`test`/`expect` from Vitest.
- `@vue/test-utils`; fresh Pinia + i18n per test.
- `legacy: false`, `locale: 'en'`, `fallbackLocale: 'el'`.
- Clear `localStorage`, reset Pinia, remove `data-theme` in `beforeEach`.
- `vi.dynamicImportSettled()` for async children; memory history + `router.isReady()` for RouterLink.
- Test behavior and rendered output; add focused specs for behavior added or fixed.

## Common Tasks

- **Page:** `src/views/` `<script setup>` view + lazy route (unique name) + EN/EL keys. `meta.hideLayout: true` only for layout-free.
- **Component:** `src/components/`; name, props, emits; localize strings.
- **Store:** register ID in `src/store/types/index.js`; setup-style.

## Build

- Vitest runs `vite.config.js` in test mode; build-only plugins skip in tests.
- Sitemap/canonical/OG URLs stay in sync across `vite.config.js`, `index.html`, `public/llms.txt`.
- Stop stale bundle-analyzer (port 8888) before rebuilding.

## Skills

Project skills live in `.agents/skills/<id>/SKILL.md` and are tracked by `skills-lock.json`; keep repo-specific trigger routing here, not in skill files. Load the matching skill before acting (use the harness's skill loader, or read its `SKILL.md` directly when the harness does not advertise it); do not wait for the user to name it.

| User asks | Load |
| --- | --- |
| Review a diff, PR, or component change before merge | `code-review` |
| Debug a bug, error, failing test, regression, or slow behavior | `diagnosing-bugs` |
| Create or reshape a page, component, layout, theme, or visual style | `frontend-design` |
| Audit existing UI for accessibility, UX, or best-practice issues | `web-design-guidelines` |

Read the skill's `SKILL.md` and any files it references relative to that directory.
