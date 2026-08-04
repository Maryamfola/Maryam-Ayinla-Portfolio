# Asset Guide

All public assets live in `public/assets`. Keep filenames unchanged unless you also update their references in `src/data/portfolio.ts`, `src/sections/Hero.tsx`, and `index.html`.

| Asset | Current filename | Recommended dimensions | Used for |
| --- | --- | --- | --- |
| Professional portrait | `profile-photo.jpg` | 900 × 1125 px or larger, 4:5 crop, under 300 KB | Hero, Open Graph, Twitter card |
| Résumé | `Maryam_Ayinla_Resume.pdf` | A4 PDF, selectable text, ideally under 2 MB | View and download résumé actions |
| CCG Assist AI visual | `project-screenshots/ccg-assist-ai.svg` | 960 × 720 or equivalent 4:3 | Featured project card |
| Lead workflow visual | `project-screenshots/lead-classification.svg` | 960 × 720 or equivalent 4:3 | Project card |
| Communication suite visual | `project-screenshots/communication-suite.svg` | 960 × 720 or equivalent 4:3 | Project card |
| News digest visual | `project-screenshots/news-digest.svg` | 960 × 720 or equivalent 4:3 | Project card |
| Favicon | `public/favicon.svg` | Square SVG | Browser tab and bookmarks |

## Replace the profile photograph

1. Crop the new professional image to approximately 4:5.
2. Export as a high-quality JPEG named `profile-photo.jpg`.
3. Place it in `public/assets`, replacing the existing file.
4. Keep meaningful alternative text in `src/sections/Hero.tsx` accurate.
5. Run `npm run build` and review the crop at mobile, tablet, and desktop widths.

## Replace the résumé

1. Export the approved résumé as a PDF with selectable text.
2. Name it `Maryam_Ayinla_Resume.pdf`.
3. Replace `public/assets/Maryam_Ayinla_Resume.pdf`.
4. Test both View Résumé and Download Résumé actions.
5. Do not place editable résumé source files in `public`; everything there is deployed publicly.

## Update project screenshots

Place replacement files in `public/assets/project-screenshots`. Optimise raster images before adding them, use descriptive filenames, and update both `image` and `imageAlt` for the relevant project in `src/data/portfolio.ts`.

Real screenshots should not expose study data, client information, credentials, API keys, or private browser details. Use demonstration data only.
