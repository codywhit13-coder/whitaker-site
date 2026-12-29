# CLAUDE.md

This file provides guidance to Claude Code when working in this repository.

## SEO / Search Console

- **Domain:** `https://whitakerautobody.com` (canonical, non-www apex — `www` 301-redirects to this via a Cloudflare zone-level Redirect Rule, set up 2026-10-07)
- **GSC Property:** `https://whitakerautobody.com/` (URL-prefix property, verified via `google-site-verification` meta tag)
- **Primary Market:** Local — Salem, MO / Dent County, MO and surrounding area. Not a national or multi-location business.
- **Tech Stack & Metadata Paths:**
  - Static HTML/CSS/JS. No build tools, no framework, no `package.json`.
  - Titles, meta descriptions, canonicals, Open Graph tags, and JSON-LD schema are hand-authored inline in each page's `<head>` — there is no shared template or CMS. A metadata change must be repeated across all 7 pages individually: `index.html`, `mechanical.html`, `autobody.html`, `scrap.html`, `parts.html`, `towing.html`, `contact.html`.
  - Sitemap: `/sitemap.xml` — static file, **not auto-generated**; update it by hand when pages are added/removed or content changes meaningfully.
  - Robots: `/robots.txt` — static, points to the sitemap above.
  - Structured data: a `WebSite` schema block (index.html only) plus an `AutoRepair` business schema repeated on every page, and a `ContactPage` schema on contact.html. The `AggregateRating` block inside index.html's `AutoRepair` schema is auto-refreshed from the live Google rating by `scripts/refresh-reviews.mjs` (see Do Not Touch).
  - Deployment: Cloudflare Pages (project `whitakerauto-site`) via GitHub Actions (`.github/workflows/deploy.yml`) on every push to `master`.
- **Indexing status (checked 2026-12-29):** `list_sitemaps` reports the submitted sitemap at 0/7 indexed, but that's stale/wrong — direct URL Inspection on all 7 pages confirms every one is "Submitted and indexed" with recent crawls and real impressions. Don't chase the sitemap number; trust URL Inspection instead.
- **Do Not Touch:**
  - `scripts/refresh-reviews.mjs` and `.github/workflows/refresh-reviews.yml` — depend on repo secret `GOOGLE_PLACES_API_KEY` and repo variable `GOOGLE_PLACE_ID`. Never hardcode, print, or log these values.
  - `.github/workflows/deploy.yml` — depends on repo secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.
  - The `google-site-verification` meta tag in each page's `<head>` — required for GSC ownership; do not remove.
  - The Customer Portal link (`https://portal.whitakerautobody.com/`) points to a separate project (the `bhph-dealer` dealership management app). Don't change its routing, auth, or data from this repo.
  - `deploy-site.ps1` is a legacy manual-deploy script that only copies `*.html` plus `css/images/js` — it silently drops `_redirects`, `robots.txt`, `sitemap.xml`, and `favicon.svg`. The GitHub Actions workflow (which deploys the full repo) is the real deploy path; treat this script as stale rather than "fixing" deploys by editing it.
- **Agent Routing:** Delegate SEO audits, GSC triage, schema generation, and metadata/content optimization for this site to the `seo-director` subagent rather than handling them ad hoc in the main session.

## Project Overview

Static 7-page website for **Whitaker Auto Body & Towing** — a 5-division automotive business in Salem, MO.
No build tools, no frameworks. Pure HTML/CSS/JS, deployed to Cloudflare Pages.

## File Structure

```
/
├── index.html        Home (hero, 5-service grid, about, CTA banner)
├── mechanical.html   Mechanical Repair
├── autobody.html     Auto Body Repair (with before/after gallery)
├── scrap.html        Scrap Metal Processing
├── parts.html        Used Car Parts / Junkyard
├── towing.html       Towing Services (24/7 phone CTA)
├── contact.html      Phone/location/hours/social sidebar (no form)
├── css/
│   └── styles.css    All styles: variables, dropdown nav, components, responsive
├── js/
│   └── main.js       Nav, dropdown, scroll, lightbox
├── scripts/
│   └── refresh-reviews.mjs   Pulls live Google rating into index.html's JSON-LD (see Do Not Touch)
└── images/
    ├── logo.png       Business logo (user-provided — replace placeholder)
    ├── hero-bg.jpg    Hero background photo
    ├── gallery/       before-NN.jpg / after-NN.jpg pairs (auto body page)
    └── services/      Per-service section images (optional)
```

## Brand

| Property      | Value                        |
|---------------|------------------------------|
| Business      | Whitaker Auto Body & Towing  |
| Phone         | (573) 729-4533               |
| Location      | Salem, MO                    |
| Facebook      | facebook.com/whitakerautobodyandtowing |
| Primary color | #2E5FA8 (steel blue)         |
| Accent color  | #9B3525 (rust/terracotta)    |
| Background    | #1a1a1a dark                 |
| Heading font  | Bebas Neue                   |
| Body font     | Inter                        |

The brand name is **"Whitaker Auto Body & Towing"** everywhere — title tags, `og:site_name`, JSON-LD `name`, the nav/footer logo, and the footer tagline. Do not reintroduce "LLC" or shortened variants ("Whitaker Towing") into any of these; a past mismatch between the logo and schema name was flagged by Google's site-name guidance and fixed 2026-10-07.

## Navigation

Sticky nav with a **Services dropdown** containing all 5 service page links.
Mobile: hamburger opens full-screen overlay; dropdown expands inline.

## Services (5 Divisions)

| Division           | Page             |
|--------------------|------------------|
| Mechanical Repair  | mechanical.html  |
| Auto Body Repair   | autobody.html    |
| Scrap Metal        | scrap.html       |
| Used Parts         | parts.html       |
| Towing             | towing.html      |

## Common Commands

Local development (PowerShell HTTP server on port 3001):

  powershell.exe -File server.ps1

Or use the launch.json configuration via Claude Preview.

## Code Style

- All CSS uses custom properties (--color-*, --space-*) — no magic numbers
- Mobile-first CSS with min-width breakpoints at 480px, 768px, 1024px, 1100px
- JS is one IIFE in main.js; page-specific code guarded with document.querySelector checks
- Gallery images must follow before-NN.jpg / after-NN.jpg naming (used by lightbox JS)

## Key Decisions

- Services dropdown nav (not flat) — 5 service links is too many for flat nav
- No email on site — contact via phone (573-729-4533) only; no contact form
- Towing page has large 24/7 phone CTA prominently above the fold
- Auto body page includes before/after gallery with lightbox (add images to images/gallery/)
- Placeholder images: add real photos to images/hero-bg.jpg and images/gallery/
- Logo: add business logo to images/logo.png (replace placeholder)
