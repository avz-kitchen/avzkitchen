# Kitchen redesign: audit and structure

This branch (`redesign/kitchen-editorial`) brings the approved prototype
(cream and plum, Inter Tight only, artichoke story, "dishes") into the
existing React app. It keeps the routes, the EN/DE split, data.json, EmailJS,
the cookie banner and the build scripts.

## What the audit found

| Area | Before | Now |
| --- | --- | --- |
| Install | `package-lock.json` out of sync, so `npm ci` failed | Lockfile regenerated, `npm ci` works |
| Dependencies | 13 unused packages (HeroUI, Tailwind, OGL, Lottie, Swiper, react-pdf, pdfjs, Cloudinary, `node`, two motion libraries...). `prop-types` used but not declared | Removed. `prop-types` declared, `sharp` moved to dev |
| Bundle | ~611 kB main JS + chunks, everything loaded on the homepage | Homepage ~127 kB + React 163 kB. Every other page is lazy-loaded |
| First paint | A 500 ms preloader hid the page on every visit | Removed |
| Global CSS | `h1 { uppercase; 900 }`, `section { padding }`, `#root { text-align:center }` leaked into every page | New design uses `k-` classes and tokens. Old rules are scoped to `.legacy-page` |
| Fonts | DM Sans + IBM Plex Serif (+ Kalam, Space Mono in CSS) | Inter Tight only, 5 weights |
| Projects | Slug logic copied in 3 places. Partner Tech had no category or id | One module: `src/data/projects.js`. Partner Tech fixed |
| SEO | Case study JSON-LD pointed at `undefined` URLs. Case studies were not prerendered | JSON-LD fixed. Every case study gets its own prerendered title and description |
| Copy | "low-carbon" claims in titles and JSON-LD | Removed (AV: no low-carbon claim) |
| Accessibility | Unlabelled controls, motion without fallbacks | Skip link, one h1 per page, labelled regions, focus styles, reduced-motion versions of the scroll story and the bloom |

## Still open

- **Lint:** 34 lint errors remain, all in legacy files (mostly missing prop types). The new files pass.
- **Missing images:** `data.json` points at images that don't exist:
  - hssho-img2.jpg
  - onua-feature.webp
  - wdr-research.webp
  - partner-tech-feature, -cms and -components
- **CLAUDE.md:** describes a different brand (Artichoke.bite, babywear), so AI tools get the wrong context.
- **Deploy:** `.github/workflows/static.yml` deploys the raw repo (not `dist`) to GitHub Pages, while `npm run deploy` uses Netlify. Keep one.
- **SEO:** `react-helmet` is unmaintained. `react-helmet-async`, or real static rendering (for example `vite-react-ssg`), would put page content, not only meta tags, into the HTML.
- **Placeholders** (in `src/i18n/kitchen.js`): the audit price and turnaround. The client quote is removed until there is a real one.
- **Case study text:** the body copy still comes from `data.json` and is in the old voice.
- **German copy:** the German lines are first drafts.
- **Pages not redesigned yet:** these still use the old components inside `<LegacyPage>`.
  - bio
  - service landing pages
  - quick audit
  - resume
  - product design
  - legal
  - privacy

## Structure

```
src/
  styles/        tokens.css (colours, type, spacing) + base.css (one title, lead, label,
                 button, link, card; all k- prefixed)
  hooks/         useInView, useActiveSection, usePrefersReducedMotion
  data/          data.json (content) + projects.js (slugs, chapters, signature dishes)
  i18n/          content.js (legacy copy) + kitchen.js (new copy, EN with DE fallback)
  components/
    brand/          artichoke geometry, ArtichokeMark, Bloom
    navbar/ footer/ sticky header (no animation) and footer
    heroSection/    HomeHero (magazine cover)
    howICook/       pinned artichoke scroll story
    project/        DishCard (the one card), DishRow, SignatureDishes
    aboutSection/   AboutTeaser (+ legacy bio parts)
    contactSection/ ContactSection, ContactStrip, TopicPicker, useEnquiryForm, sendEnquiry
    layout/         LegacyPage (scopes old styles)
    pages/          Home, Portfolio (all dishes), ProjectDetail (one dish), ServicesPage, legacy pages
```

## Rules for new work

- Use tokens from `styles/tokens.css`. Never hard-code colours.
- Use one title style (`k-title`), one pill button (`k-btn`) and one card (`DishCard`).
- Put copy in `i18n/kitchen.js`, never in components.
- Every component has its CSS file beside it and declares PropTypes.
- Motion uses transform and opacity only, and always has a reduced-motion state.
- To redesign a legacy page:
  1. Rebuild it with `k-` components.
  2. Remove its `<LegacyPage>` wrapper in `App.jsx`.
  3. Delete its SCSS.

## Build and deploy notes (Dec 10 audit fixes)

- `npm run build` now ends with `scripts/snapshot.mjs`, which saves each page's rendered HTML into `dist`, so crawlers without JavaScript see the content. It needs Chromium once per computer: `npx playwright install chromium`. Without it the build still finishes, with a warning.
- `public/_headers` sets security headers and a Content-Security-Policy. If you add a new outside service (a booking widget, a video embed), add its host to the CSP, or the browser will block it.
- `public/_redirects` sends unknown addresses to the app with a real 404 status. A new page that isn't prerendered needs its own `200` line above the last rule.

## CV (Dec 10)

- The CV lives in `src/data/cv.js` (two versions: freelance projects, full career). `/resume` shows it with a version switch and two download buttons.
- `scripts/cv-pdf.mjs` prints the page to `public/cv/angelica-valenzuela-cv-freelance.pdf` and `-career.pdf` on every build, so the PDFs match the page. Edit `cv.js`, run `npm run build`, commit the new PDFs.
- No date of birth, phone number or street address on the public CV.
