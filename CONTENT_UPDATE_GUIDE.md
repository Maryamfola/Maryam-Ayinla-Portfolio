# Content Update Guide

Most portfolio content is centralised in `src/data/portfolio.ts` and validated by TypeScript.

## Biography and headline

Update the `profile` object. Keep the headline concise and ensure professional claims remain supported by the current résumé.

## Skills

Edit `skillGroups`. Add or remove plain-language skill labels; do not introduce unsupported percentage ratings or proficiency claims.

## Experience

Edit `experiences`. Each entry follows the `Experience` interface in `src/types/portfolio.ts` and supports title, organisation, period, optional location/context, and responsibilities. Do not infer missing dates or achievements.

## Projects

Edit `projects`. Keep problem, solution, role, tools, features, outcome, image, and links current. Only add a live or repository URL when it exists and is publicly accessible.

## Education and professional development

Edit `education` and `certifications`. Confirm institution names, dates, and completion status against approved source material before publishing.

## Contact links

Edit `contactLinks`. The LinkedIn and GitHub links also appear in `src/components/SocialLinks.tsx`; update both locations if those URLs change. The email uses a `mailto:` link and no form data is collected.

## Résumé and profile photograph

Follow `ASSET_GUIDE.md`. Reusing the existing filenames avoids code changes.

## SEO and public URL

Edit the title and social metadata in `index.html`. Once the final public URL is known, replace every occurrence of `https://your-portfolio-domain.example/` in:

- `index.html`
- `public/robots.txt`
- `public/sitemap.xml`

## Quality check after an update

```bash
npm run typecheck
npm run lint
npm run build
```

Then review the site at 390 × 844, 768 × 1024, and 1440 × 900, including keyboard navigation and all external/download links.
