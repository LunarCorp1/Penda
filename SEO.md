# SEO, local search and AI discoverability — Penda High Schools

Canonical website: **https://penda.lunarcorp.site/**

This file records the SEO implementation, the owner tasks that need account
access, and the integrity rules for future content.

## 1. What is implemented in the site

| Item | Status |
| --- | --- |
| `robots.txt` | Allows Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, Google-Extended and GPTBot. Points to the sitemap. |
| `sitemap.xml` | Built by `src/pages/sitemap.xml.ts`. Lists 10 canonical, indexable URLs only. No 404, no redirects, no sample articles. |
| Canonical URLs | On every page, from `PUBLIC_SITE_URL` (defaults to `https://penda.lunarcorp.site`). `og:url` matches. |
| Titles and descriptions | Unique on every page. |
| Open Graph / Twitter | Full tags on every page, with `/images/og.jpg` (1200 × 630) made from the official logo. |
| JSON-LD | `School`, `WebSite`, `WebPage` on every indexed page. `BreadcrumbList` on nested pages. `FAQPage` on `/school-information/`. `Article` only on confirmed updates. |
| Sample updates | `noindex, follow`, no Article schema, excluded from the sitemap, labelled "Sample placeholder". |
| 404 page | `noindex`, HTTP 404 status. |
| Redirects | `/about` → `/about/` returns 301 (built worker converts the asset 307). |
| `llms.txt` | Factual summary for AI agents. Optional experiment; it does not guarantee AI visibility. |
| Essential content | All text is in static HTML. Only the mobile menu and admissions form use JavaScript. |

## 2. Cloudflare changes the owner must make

The live site sits behind Cloudflare. The `wrangler` login on this computer can
deploy the Worker (`wrangler deploy`), but its login does not have permission to
change zone settings (Bot Fight Mode, WAF, managed robots.txt). Those changes
need the owner in the Cloudflare dashboard.

Cloudflare currently adds a managed block to `robots.txt` before the site's own
rules. That block:

- disallows `Google-Extended`, `GPTBot`, `ClaudeBot`, `CCBot`, `Applebot-Extended`,
  `Bytespider`, `meta-externalagent` and other AI/training crawlers;
- sets `Content-Signal: search=yes,ai-train=no,use=reference`.

The live test also showed that a request with the `GPTBot` user agent gets
**HTTP 403** from Cloudflare. Requests with Googlebot, Bingbot, OAI-SearchBot,
ChatGPT-User and PerplexityBot user agents get **HTTP 200** with no challenge.

To match the site's stated policy (allow AI discovery, allow Google-Extended
grounding), the owner must, in the Cloudflare dashboard for `lunarcorp.site`:

1. Go to **AI Crawl Control** (also called **AI Audit / AI bots**) and disable
   the managed `robots.txt` block or change it to allow the crawlers the school
   wants. Disabling "Block AI bots" stops the HTTP 403 for GPTBot.
2. Under **Security → Bots**, check **Bot Fight Mode** and any custom WAF rules.
   Do not disable security globally. If a rule blocks a named search crawler,
   add a narrow skip rule for that crawler on `penda.lunarcorp.site` only.
3. Verify with:

   ```bash
   curl -s https://penda.lunarcorp.site/robots.txt
   curl -I -A "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)" https://penda.lunarcorp.site/
   curl -I -A "Mozilla/5.0 (compatible; OAI-SearchBot/1.0; +https://openai.com/searchbot)" https://penda.lunarcorp.site/
   ```

Note: `GPTBot` is OpenAI's model-training crawler. It is not needed for ChatGPT
Search (that is `OAI-SearchBot`) or user-requested browsing (`ChatGPT-User`).
The site allows it, but the school can choose to block it without losing
ChatGPT Search visibility.

## 3. Google Search Console — owner steps

1. Open <https://search.google.com/search-console> and add a **Domain** property
   for `lunarcorp.site` (or `penda.lunarcorp.site` as a URL-prefix property if
   the owner prefers).
2. For the Domain property, copy the TXT record Google shows. In Cloudflare DNS
   for `lunarcorp.site`, add a **TXT** record with that value and save.
3. Back in Search Console, click **Verify**.
4. Open **Indexing → Sitemaps**, submit `https://penda.lunarcorp.site/sitemap.xml`.
5. Open **URL Inspection**, paste `https://penda.lunarcorp.site/`, click
   **Test live URL**, then **Request indexing**.
6. Request indexing for `/about/`, `/academics/`, `/fees/`, `/results/`,
   `/school-information/`, `/choosing-a-school/`, `/admissions/`, `/contact/`.
7. Check **Pages** (indexing report) for errors after a few days.
8. Monitor **Performance → Search results** for queries and impressions.

## 4. Bing Webmaster Tools — owner steps

1. Open <https://www.bing.com/webmasters> and sign in.
2. Add `https://penda.lunarcorp.site/`. The easiest verification is
   **Import from Google Search Console** after step 3 above. Otherwise add the
   Bing verification TXT record in Cloudflare DNS.
3. Submit `https://penda.lunarcorp.site/sitemap.xml` under **Sitemaps**.
4. Go to **Settings → IndexNow** and enable it, or generate a key and tell the
   developer to add it. IndexNow tells Bing (and other engines that use it) when
   pages change.
5. Check **Site Explorer** and **Search Performance** for crawl and indexing
   reports.

Important: submitting a sitemap does not mean a page is indexed. Only Search
Console and Bing Webmaster Tools can confirm indexing. Being indexed does not
guarantee a ranking or an AI citation.

## 5. Google Business Profile (local SEO)

Before creating anything, search Google Maps for **Penda High Schools** and for
**Penda High Schools Dyeratu** to see whether a verified profile already exists.
If one exists, claim it and correct it. Do not create a duplicate.

Use these exact details everywhere (website, profile, directories):

- Name: **Penda High Schools**
- Location: **Dyeratu, Chikwawa, Malawi** (do not invent a street address or
  place the pin at an unverified spot; use the Dyeratu area only if the owner
  confirms it)
- Website: `https://penda.lunarcorp.site/`
- Primary category: Secondary school (or the closest category for a school that
  runs nursery, primary and secondary)
- Phone: `+265 993 85 66 11` (additional: `+265 888 85 66 11`)
- Email: `pendahighschools@gmail.com`
- Opening hours: add only if the school confirms them. The website does not
  publish hours.
- Description: use the same wording as the site description.
- Photos: use the real school photographs from `public/images/`.
- Services/attributes: add only what the school confirms (for example boarding).

After verification, ask parents to leave honest reviews. Never write fake
reviews or offer rewards for reviews.

## 6. External citations and listings checklist

Keep the name, location, phone numbers, email and website identical everywhere.

- [ ] Google Business Profile (existing or new, after duplicate check)
- [ ] Bing Places for Business (`https://www.bingplaces.com/`)
- [ ] Apple Business Connect (`https://businessconnect.apple.com/`)
- [ ] Official Facebook page (only if the school creates one; add the link to
      the site and the same contact details). No social links are on the site
      until an official account exists.
- [ ] Genuine local news coverage: when the school has real news (events,
      results with confirmed academic year), invite real Malawian outlets such
      as The Nation, Times 360 Malawi, Zodiak Broadcasting Station, Malawi24 or
      Nyasa Times. Only send factual details and real photographs.
- [ ] Local education and community directories: add the school only where the
      listing is free, legitimate and verifiable. Check any "directory" that
      asks for payment or guarantees rankings.
- [ ] Community noticeboards and parent groups: share the real website link.

Never buy links, fake listings, or reviews.

## 7. Content integrity rules

Never publish:

- rankings such as "best school in Chikwawa/Malawi" without credible evidence;
- awards, accreditation, registration numbers or teacher qualifications that
  the school has not confirmed;
- student names, results by candidate, or academic years for results until the
  school confirms them;
- facilities (laboratories, libraries, transport, etc.) that are not confirmed;
- testimonials or reviews;
- opening hours, street address or GPS coordinates.

The reported pass rates (88% Form 2 JCE, 76% MSCE) must always be labelled
"school-reported" and "not independently verified" until the school supplies
the academic year and independent evidence.

## 8. Keyword focus (natural use only)

Use these phrases in useful sentences on the relevant pages. Do not add thin
pages for each phrase.

| Page | Main focus |
| --- | --- |
| Home | Penda High Schools; school in Dyeratu, Chikwawa; nursery, primary and secondary school in Chikwawa; Form 1 to Form 4 |
| About Us | About Penda High Schools Chikwawa; school in Dyeratu; education stages; school life photos |
| Academics | Nursery schools in Chikwawa; primary education Grade 1–7 (Std 8); secondary education in Chikwawa; Form 1 to Form 4 |
| Fees | School fees in Chikwawa; day scholar and boarder fees; registration, uniform and logo amounts |
| Results | Form 2 JCE results at Penda High Schools; MSCE results at Penda High Schools (school-reported, year not yet confirmed) |
| School Information | Penda High Schools location, levels, boarding, facilities enquiry, admissions steps, reported achievements |
| Choosing a School | Choosing a school in Chikwawa; how to compare schools in southern Malawi; questions for parents |
| Admissions | Form 1 admissions enquiries in Chikwawa; joining nursery, primary or secondary |
| Contact | Penda High Schools location and contact details |
| Updates | Penda High Schools news and announcements (replace samples with real updates first) |

Broader phrases ("secondary schools in Malawi", "private schools in Malawi")
are not targeted with separate pages. Compete for Chikwawa first; wider
visibility depends on real content, real updates and external citations over
time.

## 9. Not yet verified / owner inputs needed

- Academic years for the 88% JCE and 76% MSCE figures.
- Whether the school wishes to be described as a private school (site currently
  says "fee-paying school").
- Facilities list, street address/GPS pin (optional), opening hours.
- Real School Updates articles with dates and photographs.
- Official social media accounts.
- Confirmation that the school is a mixed day and boarding school (the fees
  structure lists day scholar and boarder amounts).
