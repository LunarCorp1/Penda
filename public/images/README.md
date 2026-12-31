# Image assets

The official school logo and school photographs are kept in this folder.
The website shows them on the pages listed below.

## Files

| File | Used on | Notes |
| --- | --- | --- |
| `logo.png` | Header, mobile bar, menu and footer | Official Penda logo with a transparent background and trimmed margins. Shown on a cream plaque on dark surfaces. The browser tab icon is `public/favicon.png`. |
| `hero.jpg` | Home hero | Portrait photo of secondary learners. |
| `about.jpg` | Home (About Penda band) | Learners in graduation gowns with certificates. |
| `students.jpg` | About Us | Group of learners in school uniform. |
| `academics.jpg` | Academics | Primary learners in front of a painted reading mural. |
| `gallery/day-care.jpg` | About Us (School life) | Young learners in uniform outdoors. |
| `gallery/early-years.jpg` | About Us (School life) | Young learners in maroon sweaters. |
| `gallery/primary.jpg` | About Us (School life) | Primary pupils outside a classroom. |
| `gallery/primary-learners.jpg` | About Us (School life) | Primary learners against a brick wall. |
| `gallery/secondary.jpg` | About Us (School life) | Secondary students outdoors. |
| `gallery/secondary-group.jpg` | About Us (School life) | Large group of secondary students outdoors. |
| `updates/<file>.jpg` | School Updates | Names are set in `src/data/updates.ts`. Optional; a labelled placeholder box shows when a file is missing. |
| `og.jpg` | Social sharing image | Optional. 1200 x 630 px. |

After adding or replacing a file, rebuild (`npm run build`) or restart `npm run dev`.
A missing file shows a labelled placeholder box instead of a broken image.

Do not edit or recolour people in photographs. Pages crop photos for display
with CSS only (`object-fit: cover`). `gallery/secondary-group.jpg` was cropped to
remove a camera date stamp, without cutting any people.
Keep the alt text in the page files accurate when a photograph changes.
