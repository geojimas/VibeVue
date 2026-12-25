![MIT License](https://img.shields.io/badge/license-MIT-green.svg)

# Vue 3 + Vite Starter Template

This template is a solid foundation to build Vue 3 apps quickly using Vite. It includes:

* **Vue 3** with `<script setup>` SFCs for a clean and modern syntax.
* **Vite** for lightning-fast dev server and build.
* **Vitest** for components unit testing (the official Vitest).
* **Vue-I18n** for components Localization (the official).
* **Tailwind CSS** + **DaisyUI** for utility-first styling and prebuilt UI components.
* **Pinia** for state management (the official Vue store).
* **Vue Router** for SPA routing with dynamic routes and navigation guards.
* **PWA** support with installable app capabilities for a native-like experience.
* **ESLint** configured for consistent code style and quality.
* **Native Git pre-commit hooks** (`.githooks/pre-commit`) for automated code linting and unit testing — no hook dependency.
* **Bundle Analyzer** for inspecting and optimizing bundle size (writes `stats.html` on build).
* **SEO** automatically generating a sitemap.xml, helping search engines crawl site routes efficiently.
* A restrained, **minimal design system** with shared color tokens, quiet link tones, responsive layout and reduced-motion support.
* **AI-agent ready**: shared instructions in `AGENTS.md` and project skills in `.agents/skills/` (see [AI Agents](#ai-agents)).

---

## Getting Started

### Prerequisites

* Node.js 22+ and npm 9+ (see `engines` in `package.json`)

### Install dependencies

```bash
npm install
```

`npm install` also links the tracked pre-commit hook: the `prepare` script
(`scripts/prepare.mjs`) sets `core.hooksPath` to `.githooks`, so commits run
`npm run check:ci` via `.githooks/pre-commit` — no hook library to install. If
you install with `--ignore-scripts`, run `npm run prepare` once to link it.

### Run development server

```bash
npm run dev
```

Open your browser to start coding.

### Build for production

```bash
npm run build
```

### Run the full check (lint + tests)

```bash
npm run check
```

`npm run check` applies ESLint fixes; `npm run check:ci` runs the same gate
without rewriting files and is what the pre-commit hook (`.githooks/pre-commit`)
and CI use.

### Update Packages version

```bash
npx npm-check-updates --interactive
```

---

## AI Agents

This repo is ready for AI coding harnesses out of the box. Development conventions and design guidance are documented in [AGENTS.md](./AGENTS.md).

* [`AGENTS.md`](./AGENTS.md) - instructions shared by agents and contributors, including the request-to-skill map.
* `CLAUDE.md` - points Claude Code at `AGENTS.md`.
* `.agents/skills/` - project-local skills (single source of truth, tracked in `skills-lock.json`). OpenCode discovers them natively and auto-invokes from each `description`; the request-to-skill map in `AGENTS.md` routes common requests in any harness. Keep trigger routing in `AGENTS.md`; skill files are upstream-managed.

---

## Tech
![Tech stack and tools overview](./public/tech.png)

---

## Performance
![Performance diagnostic overview](./public/diagnose.png)

---

## Contributing
Feel free to open issues or pull requests to improve the template! Run `npm run check:ci` before committing — the pre-commit hook in `.githooks/` runs the same gate.
