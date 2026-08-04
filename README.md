# Maryam Ayinla Portfolio

A polished, responsive single-page portfolio presenting Maryam Ayinla's clinical data management experience, AI automation work, prompt-engineering capabilities, education, and selected projects.

## Technology stack

- React 19
- TypeScript (strict mode)
- Vite
- Lightweight, reusable SVG icon components
- Structured global CSS with responsive and print styles
- Static assets only; no backend, database, authentication, tracking, or environment variables

## Local setup

Requirements: Node.js 20 or later and npm.

```bash
npm install
npm run dev
```

Open the local URL shown by Vite, usually `http://localhost:5173`.

## Available scripts

- `npm run dev` — start the development server.
- `npm run typecheck` — run strict TypeScript checks.
- `npm run lint` — run ESLint.
- `npm run build` — type-check and create the production build in `dist`.
- `npm run check:browser` — verify required viewports against a running preview (Windows Edge by default).
- `npm run preview` — serve the production build locally.

## Project structure

```text
public/
  assets/                 Profile image, résumé PDF, and project visuals
  favicon.svg
  robots.txt
  sitemap.xml
src/
  components/             Reusable navigation, headings, cards, and links
  data/portfolio.ts       Typed portfolio content and URLs
  sections/               Page sections
  styles/global.css       Design system, responsive rules, and print styles
  types/portfolio.ts      Content interfaces
  App.tsx
  main.tsx
```

## Production build

```bash
npm run build
npm run preview
```

The deployable output is `dist`. See [DEPLOYMENT.md](./DEPLOYMENT.md) for GitHub, Vercel, custom-domain, and rollback steps.

## Content and assets

- Edit structured text in `src/data/portfolio.ts`.
- Replace assets using the same filenames to avoid code changes.
- See [CONTENT_UPDATE_GUIDE.md](./CONTENT_UPDATE_GUIDE.md) and [ASSET_GUIDE.md](./ASSET_GUIDE.md).

## Privacy

This static site does not collect or store visitor information. Contact actions use direct email and external profile links.

## Before deployment

Replace `https://your-portfolio-domain.example/` in `index.html`, `public/robots.txt`, and `public/sitemap.xml` with the final public portfolio URL.
