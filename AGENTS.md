# AGENTS.md

This document provides an overview of the project structure for developers and AI agents working on this codebase.

## Project Overview

A single-page marketing site for Business Depot Consulting, a business-to-business consulting service in Alausa, Lagos. Built with TanStack Start and deployed on Netlify.

### Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| Language | TypeScript 5.9 (strict mode) |
| Deployment | Netlify |

## Directory Structure

```
├── public
│   └── favicon.ico
├── src
│   ├── routes
│   │   ├── __root.tsx  # Root layout: fonts, meta tags, global styles.
│   │   └── index.tsx   # The entire one-page site (header, hero, services, about, reviews, map, footer).
│   ├── router.tsx       # TanStack Router setup.
│   └── styles.css       # Tailwind import + CSS custom properties (color palette, fonts).
├── netlify.toml  # Build command (vite build), publish directory (dist/client), dev server settings.
├── package.json
├── tsconfig.json  # @/* path alias for src/*
└── vite.config.ts
```

## Key Concepts

### File-Based Routing (TanStack Router)

Routes are defined by files in `src/routes/`:

- `__root.tsx` - Root layout wrapping all pages, sets page title/meta and loads the Fraunces + Manrope fonts
- `index.tsx` - The `/` route; every section of the site lives here as small components (`Hero`, `Services`, `About`, `Reviews`, `Location`, `CallToAction`, `SiteFooter`)

The site has no other routes — it is intentionally a single page with anchor-link navigation.

## Content & Business Details

All business facts (address, phone number, WhatsApp link, hours, rating) are declared as constants at the top of `src/routes/index.tsx` so they only need updating in one place.

- Phone / WhatsApp: 0802 320 0801
- Address: 5 Ishola Bello Street, Off Iyalla Street, Alausa, Lagos
- The map section embeds a Google Maps iframe built from the address string — no API key required.

## Configuration Files

| File | Purpose |
|------|---------|
| `vite.config.ts` | Vite plugins: TanStack Start, Netlify, Tailwind |
| `tsconfig.json` | TypeScript config with `@/*` path alias for `src/*` |
| `netlify.toml` | Build command, output directory, dev server settings |
| `styles.css` | Tailwind import + CSS custom properties (forest/gold palette, fonts) |

## Development Commands

```bash
npm run dev      # Start dev server
npm run build    # Production build
```

## Conventions

### Styling
- Tailwind CSS utility classes throughout
- CSS variables in `styles.css` define the palette (`--forest`, `--gold`, `--paper`, `--ink`) and are referenced via `var(--token)` in Tailwind arbitrary values
- Display headings use the `font-display` utility (Fraunces); body copy uses the default Manrope

### TypeScript
- Strict mode enabled
- Import paths use the `@/` alias
