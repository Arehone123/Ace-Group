# Ace the Academia — website

The website for Ace the Academia, a South African education and educational
technology company: https://acetheacademia.org

Built with **React 19**, **React Router 6** and **Vite 6**, and **prerendered
to static HTML** at build time with
[`vite-react-ssg`](https://github.com/Daydreamer-riri/vite-react-ssg), so every
page is fully readable by search engines, link previews and AI tools.

## Where registration happens

The website itself stores no personal information.

| What | Where |
| --- | --- |
| Tutoring | WhatsApp, with a pre-filled message (`/register`, `/tutoring`) |
| Bootcamps | The bootcamp platform, https://bootcamps.acetheacademia.org (listings, registration, certificates at `/verify`) |
| Schools, organisations, general questions | WhatsApp or email (`/register`, `/for-organisations`, `/contact`) |

The `/events` and home pages also list upcoming bootcamps live from the
platform's public API (`GET /api/v1/discover`), after the page loads. If the API
can't be reached (or the browser blocks the request), the page shows a link to
the platform instead.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/tutoring` | Online tutoring: subjects, prices, modules, tutors, how to register |
| `/events` | Bootcamps & events (dark "poster" style) |
| `/edtech` | Educational technology (in development) |
| `/for-organisations` | Training for schools and organisations |
| `/about` | About, founders, story |
| `/contact` | Contact |
| `/register` | Registration chooser |
| `/privacy-policy`, `/terms-of-service`, `/refund-policy`, `/delivery-timeline` | Legal |
| `/404` | Not found (served by Vercel for unknown paths; `noindex`) |

Old URLs (`/divisions/*`, `/bootcamps`, `/programmes`) are redirected in
`vercel.json`.

## Editing content

| File | What it holds |
| --- | --- |
| `src/data/site.js` | Contact details, links, navigation, the offers list and their status labels, WhatsApp messages |
| `src/data/tutoring.js` | Everything on the tutoring page: subjects, prices, modules, tutors |
| `src/data/events.js` | Workshops and events (not bootcamps). Add only confirmed events. |
| `src/data/legal.js` | Legal pages |

Bootcamp details are managed on the bootcamp platform, not in this repository.

## Commands

```bash
npm ci            # install exactly what's in package-lock.json
npm run dev       # local development server
npm run build     # prerender every page to dist/ and write dist/sitemap.xml
npm run check     # check the built site (domains, titles, links, sitemap, wording)
npm run lint      # ESLint
npm run preview   # serve the production build locally
```

Run `npm run build && npm run check` before pushing.

## Project structure

```
index.html                 App shell, favicon, site-wide structured data
vite.config.js             Vite + vite-react-ssg config
vercel.json                Vercel config (clean URLs, redirects)
eslint.config.js           ESLint config
scripts/
  generate-sitemap.mjs     Writes dist/sitemap.xml from the built pages
  check-site.mjs           Checks the built site (npm run check)
public/
  fonts/                   Self-hosted Fraunces, Outfit and IBM Plex Mono (with licences)
  brand/                   Logo and emblem images
  tutors/                  Tutor photos
  og-image.png             Social share image
  robots.txt, llms.txt     Crawl rules and a plain-text summary for AI tools
src/
  main.jsx                 Entry point (ViteReactSSG) and global styles
  routes.jsx               Route table
  Layout.jsx               Header, footer, mobile action bar, scroll handling
  styles/                  tokens.css (colours, fonts), base, layout, components, chrome
  components/              SiteHeader, SiteFooter, StickyActions, Seo, PageIntro,
                           Status, WhatsAppForm, UpcomingBootcamps, RouteLink
  pages/                   One file per page; legal/ for the legal pages
  data/                    Content (see above)
  lib/                     bootcampOrganizerClient.js (bootcamp platform API), format.js
```

## Environment variables

| Variable | Used for | Default |
| --- | --- | --- |
| `VITE_BOOTCAMP_API_URL` | Bootcamp platform API base URL | `https://bootcamps.acetheacademia.org` |

`.env.development` points this at a local platform (`http://localhost:4010`).

## Deployment (Vercel)

- **Root directory:** `my-app`
- **Framework preset:** Vite
- **Build command:** `npm run build`
- **Output directory:** `dist`
