# Vertex

A world-class, multi-page marketing site for **Vertex** — a fictional AI productivity
platform. Built as a polished, fully-interactive React single-page application with a
dark-luxury aesthetic, custom cursor, 3D hero, smooth scrolling, and rich motion
throughout.

## Tech stack

- **React 18** + **Vite**
- **React Router v6** — 5 pages with animated route transitions
- **Framer Motion** — page transitions, reveals, and micro-interactions
- **Three.js** — WebGL hero (metallic torus knot, orbiting light, particle field)
- **GSAP + ScrollTrigger** — synced with Lenis for scroll-driven animation
- **Lenis** — buttery smooth scrolling
- **Tailwind CSS** — custom dark-luxury design tokens
- **Google Fonts** — Syne (headings), DM Sans (body), JetBrains Mono (code)

## Getting started

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build
npm run preview  # preview the production build
npm run lint     # lint
```

## Pages

| Route          | Description                                                        |
| -------------- | ----------------------------------------------------------------- |
| `/`            | Landing — 3D hero, logo marquee, bento grid, testimonials, stats  |
| `/features`    | Tabbed feature explorer + "how it works" + reused bento grid      |
| `/pricing`     | Monthly/yearly toggle, 3 plans, FAQ accordion, comparison table   |
| `/about`       | Story, mission counters, team grid, values                        |
| `/blog`        | Searchable, filterable post grid                                  |
| `/blog/:slug`  | Individual article with related posts                             |
| `*`            | 404 "lost in the void"                                            |

## Highlights

- **Custom cursor** — instant dot + lerped ring that reacts to hover and click.
- **Loading screen** — letter-by-letter "VERTEX" reveal with a filling progress bar.
- **Scroll progress bar** — gradient indicator pinned to the top of the viewport.
- **3D tilt cards** — mouse-tracked perspective tilt with a moving shine overlay.
- **Global modals & toasts** — Sign-in modal, demo video modal, success toasts.

## Project structure

```
src/
  components/        Reusable UI (Navbar, Hero, BentoGrid, Testimonials, modals, …)
  context/           Global UI state (toasts + modals)
  data/              Content (blog posts, pricing, team, testimonials)
  hooks/             useLenis (smooth scroll + GSAP sync)
  lib/               Image helpers (curated Unsplash photo URLs)
  pages/             Route-level page components
```

> Imagery is served directly from Unsplash via stable photo IDs.
