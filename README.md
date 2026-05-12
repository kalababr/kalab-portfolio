# Kalab Abraham — Portfolio

A high-end, dark-first personal portfolio built with **TanStack Start** (React 19 + Vite), **Tailwind CSS v4**, **Three.js / React Three Fiber**, **GSAP + ScrollTrigger**, **Framer Motion**, and **Lenis** for smooth scrolling.

---

## Tech Stack

- **Framework:** TanStack Start v1 (React 19, Vite 7, file-based routing)
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS v4 (via `src/styles.css`) + shadcn/ui primitives
- **3D / WebGL:** three, @react-three/fiber, @react-three/drei
- **Animation:** gsap (ScrollTrigger), framer-motion, lenis
- **Runtime target:** Cloudflare Workers (via `wrangler.jsonc`)

---

## Prerequisites

- **Node.js** ≥ 20
- **Bun** ≥ 1.1 (recommended) — install: <https://bun.sh>
  - npm/pnpm/yarn also work, but `bun` is what the project is configured for.

---

## Local Setup

```bash
# 1. Install dependencies
bun install

# 2. Start the dev server (http://localhost:5173)
bun run dev
```

That's it — there are no required environment variables for the portfolio out of the box.

---

## Environment Variables

This portfolio runs without any secrets. If you extend it (contact form backend, analytics, etc.), create a `.env` file in the project root:

```bash
# .env  — example
VITE_SITE_URL="https://kalababraham.dev"
VITE_CONTACT_ENDPOINT=""        # e.g. a serverless form handler
VITE_PLAUSIBLE_DOMAIN=""        # optional analytics
```

Rules:
- Variables exposed to the browser **must** be prefixed with `VITE_`.
- Server-only secrets (no `VITE_` prefix) are read inside `.handler()` of `createServerFn` — never at module top level.
- Never commit `.env` — it is gitignored.

---

## Available Scripts

| Command | What it does |
|---|---|
| `bun run dev` | Start Vite dev server with HMR |
| `bun run build` | Production build (Cloudflare Worker output) |
| `bun run start` | Preview the production build locally |
| `bun run lint` | Run ESLint over the codebase |

---

## Project Structure

```
src/
├── routes/                  # File-based routes (TanStack Router)
│   ├── __root.tsx          # Root layout + SEO metadata
│   └── index.tsx           # Home page (assembles all sections)
├── components/
│   ├── portfolio/          # Hero, About, Skills, Projects, etc.
│   ├── three/              # R3F scenes (ParticleField, AvatarOrb)
│   └── ui/                 # shadcn/ui primitives
├── lib/
│   └── animations/         # useMagnetic, etc.
└── styles.css              # Tailwind v4 + design tokens (oklch)
```

To customize content, edit the files in `src/components/portfolio/` (name, bio, projects, testimonials, contact email, social links).

---

## Deployment

The project is configured for **Cloudflare Workers** via `wrangler.jsonc`.

```bash
bun run build
bunx wrangler deploy
```

It also deploys cleanly to any platform that supports a Node/Vite SSR build (Vercel, Netlify, Fly, etc.) — adjust the adapter in `vite.config.ts` if needed.

---

## License

Personal project © Kalab Abraham. Code MIT, content all rights reserved.
