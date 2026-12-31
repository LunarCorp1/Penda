# Penda High Schools — website

Static, responsive website for **Penda High Schools**, Dyeratu, Chikwawa, Malawi.

Built with [Astro](https://astro.build). Pages are pre-rendered to HTML at build time.
Only the mobile menu and the admissions form send JavaScript to the browser.

## Commands

```bash
npm install        # install dependencies
npm run dev        # local dev server on http://localhost:3000
npm run check      # type check (.astro and .ts files)
npm run build      # production build into dist/
npm run preview    # serve the production build locally
```

Requires Node.js 22 or newer.

## Project structure

```
public/
  favicon.svg               Temporary monogram icon (replace with the official logo)
  robots.txt
  images/                   Official logo and school photographs (see images/README.md)
src/
  components/
    Header.astro            Top bar, desktop nav, admissions button, mobile menu + script
    Footer.astro            Logo, description, navigation, contact, copyright
    Logo.astro              Official logo if present, otherwise a typographic wordmark
    Photo.astro             Real photo if present, otherwise a labelled placeholder box
    SectionHeading.astro    Reusable eyebrow + title + optional link
    UpdateCard.astro        Card for a School Updates entry
    ContactDetails.astro    Location, Managing Director, Bursar and email links
    CtaBand.astro           Admissions call-to-action band
    AdmissionsForm.astro    Enquiry form markup, validation and feedback script
  data/
    site.ts                 School name, location, contacts, navigation
    academics.ts            Education levels and wording
    fees.ts                 Fee structure by class
    results.ts              School-reported pass rates
    updates.ts              School updates (news, events, announcements)
  layouts/
    BaseLayout.astro        HTML shell, fonts, SEO tags, Open Graph, JSON-LD
  pages/
    index.astro             Home
    about.astro             About Us
    academics.astro         Academics
    fees.astro              Fees structure
    results.astro           Results
    updates/index.astro     School Updates list
    updates/[slug].astro    School Updates article
    admissions.astro        Admissions enquiry
    contact.astro           Contact
    404.astro               Page not found
  styles/
    global.css              All site styles and brand tokens
```

## Content updates

All school content lives in `src/data/`. Edit the files and rebuild.

- **Results** — `src/data/results.ts`. Add the academic year in the `year` field
  (for example `'2025'`) when the school confirms it.
- **School updates** — `src/data/updates.ts`. The three current entries are
  sample placeholders (`isSample: true`) and show a "Sample placeholder" badge.
  Replace them with confirmed school information, add the date, and set
  `isSample` to `false`. Update articles can be added or removed freely.
- **Fees** — `src/data/fees.ts`. Amounts are in Malawi Kwacha (K), as supplied
  in the school's fees structure. Edit the amounts there and rebuild.
- **Academics** — `src/data/academics.ts`. Do not add subjects, programmes or
  qualifications unless the school has confirmed them.
- **Contact details** — `src/data/site.ts`.

### Brand colours

Defined once in `src/styles/global.css`:

| Token | Value |
| --- | --- |
| Background | `#FAF8F2` |
| Deep maroon | `#6A1E2D` |
| Gold accent | `#C9A227` |
| Main text | `#282326` |

## Missing information

The official logo and school photographs are in `public/images/`. These items
still need to come from the school:

- **Mission and vision statements** — not shown because no verified wording was
  supplied. Add verified text to `src/pages/about.astro` when available.
- **Academic years for the results** — not shown yet (see `src/data/results.ts`).
- **School Updates content and photos** — the three entries are sample
  placeholders. Add real updates and photos in `src/data/updates.ts` and
  `public/images/updates/`.
- **Official social media accounts** — no footer social links are shown because
  no official accounts were supplied.
- **Favicon** — `public/favicon.svg` is still a temporary monogram. Replace it
  with an icon made from the official logo.
- **Production domain** — set `PUBLIC_SITE_URL` at build time to enable
  canonical links and Open Graph URLs.

## Admissions form

The admissions form is a **frontend-only demonstration**. It validates the
fields, shows clear error messages, and then offers a ready-made email
(`mailto:`) so the visitor can send the enquiry from their own email app.
It never claims that an enquiry was sent.

To make submissions operational, one of these is needed:

1. **A form backend** (for example Formspree, Web3Forms, or a serverless
   function) that accepts a `POST` with the form fields, plus a school inbox to
   receive them. Then in `src/components/AdmissionsForm.astro`:
   - add `action="https://..."` and `method="POST"` to the `<form>`;
   - send the data with `fetch` in the submit handler and show the success
     message only after a successful response;
   - remove the "Demonstration form" note and update the success text.
2. **Or an email service** connected to the school mailbox.

Never put API keys directly in the page. Use server-side code or a service that
issues a public form key.

## SEO and metadata

- Each page sets its own `<title>` and description through `BaseLayout`.
- Open Graph and Twitter card tags are included.
- Canonical and `og:url` are added when `PUBLIC_SITE_URL` is set:

  ```bash
  PUBLIC_SITE_URL=https://your-domain.example npm run build
  ```

- `robots.txt` allows all pages.
- JSON-LD `EducationalOrganization` uses only confirmed details.

## Deployment

The build output is the static `dist/` folder. Deploy it to any static host
(Netlify, Cloudflare Pages, GitHub Pages, or a normal web server).

GitHub Pages note: set `site` and `base` in `astro.config.mjs` if the site is
served from a repository sub-path.

## GitHub

Remote: `https://github.com/LunarCorp1/Penda.git` (branch `main`).

If the push was not done from the build environment, run:

```bash
git remote add origin https://github.com/LunarCorp1/Penda.git   # if no origin yet
git push -u origin HEAD:main
```

Git will ask for a GitHub username and a personal access token (or use
`gh auth login` first).
