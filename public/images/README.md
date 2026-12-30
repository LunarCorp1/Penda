# Image assets

The school photographs and official logo were **not** supplied with the repository.
The website shows clearly labelled placeholder boxes (and a typographic wordmark)
until the real files are added here.

## Files to add

| File | Used on | Notes |
| --- | --- | --- |
| `logo.png` (or `logo.svg`, `logo.webp`) | Header and footer | Official Penda logo. Shown exactly as supplied. |
| `hero.jpg` | Home hero | Recommended: portrait or 4:5 crop, at least 1200 x 1500 px. |
| `about.jpg` | Home and About Us pages | Recommended: 4:5 portrait, at least 1200 x 1500 px. |
| `academics.jpg` | Academics page | Recommended: 4:5 portrait, at least 1200 x 1500 px. |
| `og.jpg` | Social sharing image | Optional. 1200 x 630 px. |
| `updates/<file>.jpg` | School Updates | Names are set in `src/data/updates.ts`. Recommended 1200 x 800 px. |

After adding a file, rebuild (`npm run build`) or restart `npm run dev`.
The placeholder switches to the real photograph automatically.

Do not edit or recolour people in photographs. Crop with CSS only (`object-fit: cover`).

Replace `public/favicon.svg` with an icon made from the official logo when it is available.
