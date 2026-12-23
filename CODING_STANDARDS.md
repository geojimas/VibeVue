# CODING_STANDARDS.md

Reviewer judgement calls, read during review — not implementation. Implementation facts live in `docs/conventions.md`; anything mechanical belongs in lint or tests, not here.

## Design

- Flag cards, shadows, badges, filled blocks, or decorative markers introduced where no existing component already uses them.
- Flag motion beyond page-load `BaseFade` transitions, or transitions that ignore `prefers-reduced-motion`.
- Flag colors built outside the `--color-brand` token system.

## Components and state

- Flag heavy/below-the-fold children mounted synchronously, and repeated literals that belong in `src/constants/index.js`.
- Flag stores that are not setup-style or whose ID is not registered.

## Localization

- Flag user-visible strings outside `$t()`.
- Locale parity is enforced by `src/locales/locales.spec.js`; still check added EN/EL values are real translations, not copies.

## Testing

- Flag tests asserting implementation details over behavior and rendered output.
- Flag added or fixed behavior without a focused spec.

## Build

- Flag URL changes made in only one of `vite.config.js`, `index.html`, `public/llms.txt`.
