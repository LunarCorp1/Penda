# Penda High Schools — website

Static, responsive website for **Penda High Schools**, Dyeratu, Chikwawa, Malawi.

Built with [Astro](https://astro.build). Pages are pre-rendered to HTML at build time.
Only the mobile menu and the admissions form send JavaScript to the browser.

Live site: **https://penda.lunarcorp.site/**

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
  favicon.png               Browser tab icon made from the official logo mark
  robots.txt                Crawler access rules + sitemap URL
  llms.txt                  Plain-language summary for AI and browsing agents
  images/                   Official logo, og.jpg and school photographs (see images/README.md)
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
    site.ts                 School name, location, contacts, canonical URL, navigation
    seo.ts                  JSON-LD builders (School, WebSite, WebPage, BreadcrumbList, Article, FAQPage)
    academics.ts            Education levels and wording
    fees.ts                 Fee structure by class
    results.ts              School-reported pass rates
    updates.ts              School updates (news, events, announcements)
  layouts/
    BaseLayout.astro        HTML shell, fonts, SEO tags, canonical, Open Graph, JSON-LD
  pages/
    index.astro             Home
    about.astro             About Us
    academics.astro         Academics
    fees.astro              Fees structure
    results.astro           Results
    school-information.astro  School information for parents (with FAQ)
    choosing-a-school.astro   Guide for parents on choosing a school in Chikwawa
    updates/index.astro     School Updates list
    updates/[slug].astro    School Updates article
    admissions.astro        Admissions enquiry
    contact.astro           Contact
    sitemap.xml.ts          Builds /sitemap.xml from canonical, indexable pages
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
  Sample articles are `noindex` and are left out of the sitemap, and they do not
  get Article structured data. Replace them with confirmed school information,
  add the date, and set `isSample` to `false`. Update articles can be added or
  removed freely.
- **Fees** — `src/data/fees.ts`. Amounts are in Malawi Kwacha (K), as supplied
  in the school's fees structure. Edit the amounts there and rebuild.
- **Academics** — `src/data/academics.ts`. Do not add subjects, programmes or
  qualifications unless the school has confirmed them.
- **Contact details** — `src/data/site.ts`.
- **Logo** — `public/images/logo.png` (transparent background, trimmed).
  The browser tab icon is `public/favicon.png`.
- **Social share image** — `public/images/og.jpg` (1200 × 630). Replace it with
  a real school photo if the school prefers.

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
- **Facilities list** — not published until the school confirms details.
- **Street address, GPS pin and opening hours** — not published because the
  school has not supplied them. Add them only when confirmed.
- **Official social media accounts** — no social links are shown because no
  official accounts were supplied.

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

- Canonical website: **https://penda.lunarcorp.site/**. Set `PUBLIC_SITE_URL`
  at build time to override (for a domain change):

  ```bash
  PUBLIC_SITE_URL=https://penda.lunarcorp.site npm run build
  ```

  If it is not set, the build falls back to `https://penda.lunarcorp.site`.
- Every page has a unique `<title>`, meta description, canonical URL, Open Graph
  tags, Twitter card tags and JSON-LD.
- JSON-LD includes `School`, `WebSite` and `WebPage` on every indexed page,
  `BreadcrumbList` on nested pages, `FAQPage` on `/school-information/`, and
  `Article` only on confirmed School Updates articles. No ratings, reviews,
  opening hours, street address or GPS data are published.
- `/sitemap.xml` lists only canonical, indexable pages. It leaves out the 404
  page and sample update articles.
- `robots.txt` allows search engines and AI discovery crawlers (Googlebot,
  Bingbot, OAI-SearchBot, ChatGPT-User, Google-Extended, GPTBot) and points to
  the sitemap.
- `llms.txt` gives a short factual summary for AI agents. It is an optional
  experiment and does not guarantee any AI visibility.
- Sample School Updates articles are `noindex` until they are replaced with
  confirmed content.
- Cloudflare currently adds a managed block to `robots.txt` that disallows
  Google-Extended, GPTBot and several other AI crawlers, and it returns HTTP 403
  to GPTBot. Change this in the Cloudflare dashboard if the school wants those
  crawlers to have access. See `SEO.md`.

## Deployment

Live site (hosted with Freebuff Sites on Cloudflare):
**https://penda.lunarcorp.site/** (custom domain) and
`https://penda-high-schools-dhbpvx.freebuff.site` (Sites production URL).

- `site.json` holds the site ID and the preview, production and custom-domain URLs.
- `deploy.json` lists the Worker (`site-worker.mjs`) and the `dist/` folder.
- `site-worker.mjs` serves `dist/`, turns directory redirects into 301s, and
  returns the branded 404 page for unknown addresses.

To publish a new build:

```bash
PUBLIC_SITE_URL=https://penda.lunarcorp.site npm run build
npx wrangler deploy --config wrangler.jsonc   # custom domain worker (penda.lunarcorp.site)
```

Then deploy `deploy.json` to the Sites site (preview first, then production) to
keep `penda-high-schools-dhbpvx.freebuff.site` in sync. The custom domain
`penda.lunarcorp.site` is served by the `penda-high-schools` Cloudflare Worker
in the owner's account (`wrangler.jsonc`). `wrangler.jsonc` must stay in sync
with `site-worker.mjs` and `dist/`.

The build output is also a plain static `dist/` folder that can be deployed to
any static host (Netlify, Cloudflare Pages, GitHub Pages, or a normal web
server).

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
