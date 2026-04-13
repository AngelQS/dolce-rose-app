# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # Start development server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

No test runner is configured.

## Stack

- **Next.js 16.2.1** with App Router — has breaking changes vs older versions; read `node_modules/next/dist/docs/` before writing any Next.js-specific code
- **React 19.2.4** with React Compiler enabled (`reactCompiler: true` in next.config.ts) — manual `useMemo`/`useCallback` are unnecessary and should be avoided
- **Tailwind CSS v4** — configured entirely via CSS `@theme` block in `src/app/globals.css`, no `tailwind.config.js` file
- **TypeScript** with strict mode and path alias `@/*` → `./src/*`

## Architecture

Single-page marketing site in Spanish for "Dolce Rosé," a pastry shop in Lima, Peru. No backend, API routes, or database.

Page composition in `src/app/page.tsx`:
```
Navbar → Hero → About → Gallery → Testimonials → Footer
```

All components live in `src/app/components/`. They are all client-side React components.

## Styling

Brand tokens are defined in `src/app/globals.css` under `@theme`:
- `--color-brand-pink` / `pink-light` / `pink-dark`
- `--color-brand-gold` / `gold-light`
- `--color-brand-cream`, `brand-gray`, `brand-dark`, `brand-muted`

Pre-built utility classes defined in globals.css (use these instead of repeating Tailwind patterns):
- `btn-primary`, `btn-secondary` — CTA buttons
- `nav-link` — navigation anchor
- `testimonial-card`, `gallery-placeholder` — section-specific containers
- `section-divider`, `hero-gradient`, `text-gold-gradient`

Custom animations available: `animate-fadeInUp`, `animate-fadeIn`, `animate-floatSlow`

Fonts loaded via `next/font/google` in `layout.tsx`: Playfair Display (headings) and Open Sans (body).
