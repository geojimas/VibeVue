# Conventions

Implementation branch reference, pointed to by `AGENTS.md`: read the matching section when a task touches that area. Reviewer judgement calls live in `CODING_STANDARDS.md`.

## Design

- Tokens come from `src/assets/base.css` (`--color-canvas`, `--color-ink`, `--color-muted`, `--color-line`, `--color-brand`). Build accents from `--color-brand`; DaisyUI `COLOR_VARIANTS.accent` is for buttons only.
- Themes are exactly `light`/`dark`; Tailwind sans font.
- DaisyUI is trimmed via `include:` in the `@plugin "daisyui"` block in `base.css` (base items plus `button`, `modal`, `loading` — the only daisyUI components used). Using another daisyUI component requires adding its name to `include:`, or it ships with no styles.
- `.app-link` for links, `.active-route` for exact routes; `max-w-4xl` containers, thin dividers.
- Page-load motion rules (`BaseFade`, reduced motion): see `CODING_STANDARDS.md` → Design.

## Vue and state

- `defineOptions({ name: '...' })` on reusable components.
- `defineAsyncComponent()` for heavy/below-the-fold children; lazy routes.
- Repeated values live in `src/constants/index.js`.
- Setup-style Pinia stores; `storeToRefs()` for state/getters, actions called directly.

## Localization

- `$t('group.key')` for user-visible/accessible text.
- Matching keys in `localesEN.js` and `localesEL.js` with identical structures — enforced by `src/locales/locales.spec.js`.
- `AVAILABLE_LANGUAGES` / `LANGUAGES` for choices; `$tm()`/`rt()` for arrays.
- `language` values (`localStorage.language`, `AVAILABLE_LANGUAGES`) are locale codes (`en`/`el`); `LANGUAGES` holds the display labels shown to users.

## Testing

- `*.spec.js` beside source; `describe`/`test`/`expect` from Vitest.
- `@vue/test-utils`; mount with fresh Pinia + i18n per test (`legacy: false`, `locale: 'en'`, `fallbackLocale: 'el'`).
- Clear `localStorage`, reset Pinia, and remove `data-theme` in `beforeEach`.
- `vi.dynamicImportSettled()` for async children; memory history + `router.isReady()` for RouterLink.

## Build

- Vitest runs `vite.config.js` in test mode; build-only plugins skip in tests.
- Sitemap/canonical/OG URLs stay in sync across `vite.config.js`, `index.html`, `public/llms.txt`.
- `dependencies` holds runtime-only packages (`vue`, `vue-router`, `pinia`, `vue-i18n`); build/test-only packages (`tailwindcss`, `@tailwindcss/vite`, `daisyui`, Vite and its plugins, Vitest, ESLint, Husky) belong in `devDependencies`. Production builds therefore need devDependencies installed (`npm ci` without `--omit=dev`).
- The bundle-analyzer serves its report on port 8888 and keeps the `npm run build` process alive after `dist/` is written — stop it before rebuilding, and check `dist/` output rather than treating the hang as a failed build.
- `dist/`, `dev-dist/`, `coverage/`, `node_modules/` are generated output (ESLint ignores + `.gitignore`), never source.
