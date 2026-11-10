# Aditya Srivastava’s portfolio

A Vite and React portfolio for AI product management, fintech experience, and applied machine learning projects.

## Run locally

Use Node.js 22.12 or newer.

```sh
npm ci
npm run dev
npm run lint
npm run build
```

Vercel builds the `main` branch with the Vite preset and serves `dist`.

## Components and styles

- `src/components/ui` is the shadcn UI directory. The `@/components/ui` alias lets the CLI place reusable UI in one location and keeps imports consistent as components are added.
- `src/index.css` holds the Tailwind entry point, theme variables, and portfolio styles. Tailwind runs through the Vite plugin.
- `src/App.tsx` uses the Framer Motion portrait hero and the GSAP work showcase with portfolio imagery. Both respect reduced motion. The project archive is maintained in `src/projects.ts`.

TypeScript, Tailwind, and the shadcn aliases are configured in this repo. To add a registry component, run `npx shadcn@latest add button` from the repo root. For a new Vite checkout without that setup, install TypeScript and the React types, install `tailwindcss` and `@tailwindcss/vite`, add the plugin and the CSS import, configure `@/*` to resolve to `src/*`, then run `npx shadcn@latest init`. See the [shadcn Vite guide](https://ui.shadcn.com/docs/installation/vite) for the full setup.
