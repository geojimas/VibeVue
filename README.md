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
* **Husky** with pre-commit hooks for automated code linting and unit testing.
* **Bundle Analyzer** for inspecting and optimizing bundle size.
* **SEO** automatically generating a sitemap.xml, helping search engines crawl site routes efficiently.
* A restrained, **minimal design system** with shared color tokens, quiet link tones, responsive layout and reduced-motion support.
* **AI-agent ready**: shared instructions in `AGENTS.md` and preinstalled skills for OpenCode and Claude Code (see [AI Agents](#ai-agents)).

---

## Getting Started

### Prerequisites

* Node.js & npm

### Install dependencies

```bash
npm install
```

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

### Update Packages version

```bash
npx npm-check-updates --interactive
```

---

## AI Agents

This repo is ready for AI coding harnesses out of the box. Development conventions and design guidance are documented in [AGENTS.md](./AGENTS.md).

* [`AGENTS.md`](./AGENTS.md) - instructions shared by agents and contributors.
* `CLAUDE.md` - points Claude Code at `AGENTS.md`.
* `.agents/skills/` - project-local skills (single source of truth, tracked in `skills-lock.json`). OpenCode uses them directly; Claude Code is redirected to them by `.claude/rules/skills.md`, so there is no duplicate copy under `.claude/`.

Preinstalled skills cover caveman code review, bug diagnosis, frontend design, and web interface guidelines.

---

## Tech
![](./public/tech.png)

---

## Performance
![](./public/diagnose.png)

---

## Contributing
Feel free to open issues or pull requests to improve the template! Run `npm run check` before committing — the Husky pre-commit hook runs the same gate.
