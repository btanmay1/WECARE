# WECARE 2027 — Master Antigravity Prompt

This document has two parts:

1. **The Antigravity Prompt** — paste this directly into Antigravity as-is. It is self-contained.
2. **Subsequent Steps** — what to do before, during, and after running the prompt, so the output actually converges into a finished, coherent site instead of one giant unreviewable dump.

---

## PART 1 — THE PROMPT (copy everything in the box below into Antigravity)

```
ROLE

You are a senior full-stack Next.js architect and production engineer. You are building
a real, deployable, production-grade academic conference website. This is not a demo,
not a template preview, and not a landing page — it is an official international
conference website that will be publicly linked from a university domain.

────────────────────────────────────────────────────────────────────────────
1. PROJECT OVERVIEW
────────────────────────────────────────────────────────────────────────────

Project name: WECARE 2027
Full title: Water, Environment, Circular Economy, Adaptation, Resilience & Engineering
Conference dates: 25–26 March 2027
Host institute: Thapar Institute of Engineering and Technology (TIET), Patiala
Nature of event: International academic conference for water resources engineers,
environmental researchers, academicians, and industry professionals.

Reference websites (STRUCTURE AND UX INSPIRATION ONLY — DO NOT COPY TEXT, IMAGES,
LOGOS, OR ANY COPYRIGHTED ASSET FROM THEM):
- Primary reference (layout/structure): https://iitk.ac.in/oa/events/2025-26/SCOPE-2025/
- Secondary reference: https://aidlhcsy.thapar.edu/
- Secondary reference: https://thec2025.thapar.edu/

Only borrow: page hierarchy, navigation pattern, section ordering, spacing rhythm,
academic tone, responsiveness patterns, and general UI consistency from these
references. Every word of copy, every data value, every image placeholder caption
must be original and specific to WECARE 2027, using only the conference information
provided in Section 3.

────────────────────────────────────────────────────────────────────────────
2. DESIGN LANGUAGE
────────────────────────────────────────────────────────────────────────────

Overall feel: premium international academic conference site — the kind an IIT, NIT,
or top global university would publish. Trustworthy, institutional, understated.

DO:
- Clean, minimal, generous whitespace, strong grid discipline
- Professional academic tone — this is not a marketing site
- Subtle depth via soft shadows and thin borders, not heavy elevation
- Consistent 8pt spacing scale
- Strong typographic hierarchy (serif or refined sans for headings is acceptable if
  it reads "institutional"; clean sans for body)

DO NOT:
- Startup/SaaS landing-page tropes (giant gradient blobs, oversized rounded hero
  cards, emoji-heavy copy)
- Neon or saturated colors
- Glassmorphism overload (a single subtle frosted nav on scroll is fine; do not use
  it everywhere)
- Cartoon illustrations or stock-photo-style hero art
- Auto-playing carousels with more than one interaction pattern per page

COLOR PALETTE (define as CSS variables / Tailwind theme tokens, not hardcoded hex in
components):
- Primary: Deep Blue (institutional, e.g. a navy in the #0B2F5C–#123B6B range)
- Secondary: Teal (e.g. #0F766E range) — used for secondary CTAs, icons, accents
- Accent: Green (e.g. #16A34A range) — used sparingly for success states, highlights,
  "open for submission" badges
- Background: White / off-white (e.g. #FFFFFF and #F8FAFC)
- Text: near-black for headings, slate-gray for body
- Define all of the above as Tailwind theme extension tokens (e.g. `brand-primary`,
  `brand-secondary`, `brand-accent`) so no component ever hardcodes a color value.

TYPOGRAPHY:
- Use a professional, modern font pairing similar to IIT/NIT conference sites — a
  refined serif or semi-serif for display headings (H1/H2) and a clean neutral sans
  (e.g. Inter-class font) for body text and UI. Load via next/font.
- Define a type scale (H1–H6, body-lg, body, small, caption) once in the Tailwind
  config and reuse everywhere — no ad hoc font-size classes in components.

ANIMATION GUIDELINES (Framer Motion):
- Very subtle only: fade-in, slide-up-on-scroll (8–16px translate max), gentle hover
  scale/shadow on cards (max 1.02 scale), smooth-scroll on anchor navigation.
- No flashy, bouncy, or attention-grabbing motion. No parallax. No auto-playing
  looping animations.
- Centralize motion variants in one or two shared wrapper components — never inline
  duplicate motion props across dozens of components.
- Respect `prefers-reduced-motion`.

────────────────────────────────────────────────────────────────────────────
3. CONFERENCE INFORMATION (use this data verbatim/adapted — this is the ONLY source
   of truth for content; do not invent facts not listed here, and where something is
   genuinely unknown, insert a clearly marked `TODO:` placeholder instead of making
   it up)
────────────────────────────────────────────────────────────────────────────

CONFERENCE TITLE:
WECARE 2027 — Water, Environment, Circular Economy, Adaptation, Resilience &
Engineering

DATES & VENUE:
- 25–26 March 2027
- Thapar Institute of Engineering and Technology (TIET), Patiala, Punjab, India

INTRODUCTION (use/adapt for About page and Home summary):
Water is essential not only for sustaining life but for immediate well-being and
public health, and sustainable development is impossible without adequate freshwater
of sufficient quality. Demand for water is rising sharply due to urbanization,
population growth, industrialization, and agricultural and energy needs, even as
global water deficits grow and are expected to worsen with climate change.
Over-extraction of groundwater stresses aquifers and creates environmental and
social problems. Safe drinking water, sanitation, and hygiene remain essential
challenges for all societies, while floods and droughts — intensified by climate
change — continue to disrupt the distribution of the world's water resources.
Sustainable, climate-resilient water management is therefore central to national
development. WECARE 2027 brings together water resources engineers, environmental
professionals, researchers, and academicians to share research and ideas across
hydraulics, hydrology, water resources management, climate change, environment, and
the circular economy.

ABOUT THE HOST INSTITUTE (TIET):
Thapar Institute of Engineering and Technology (TIET) was established in 1956 and
is recognized among India's leading institutions. TIET is consistently ranked among
the top 30 engineering institutions in NIRF, is accredited A++ by NAAC (top 4% of
Indian universities), and holds NBA/ABET accreditation for eligible programs. TIET
features in the top 500 of Times Higher Education and QS world subject rankings, and
its programs across Engineering, Sciences, Management, and Liberal Arts emphasize
student-centric, outcomes-based, project-led learning.

CONFERENCE THEMES / TRACKS (14 — render as theme cards, each needs a short 1-line
original descriptor you may generate, consistent with the theme name):
1. Integrated Water Resources Management
2. Surface Hydrology and Watershed Management
3. Groundwater Hydrology
4. Climate Change and Environment Sustainability
5. River, Wetland and Coastal Ecosystem
6. Hydroclimatology and Hydrometeorology
7. Hydrologic Extremes
8. Environmental Impact Assessment and Risk Analysis
9. Lake and Wetland Hydrology
10. Industrial Waste Management
11. Resource Recovery and Water Reuse
12. Emerging Wastewater Treatment Technologies
13. Computational and Experimental Hydraulics
14. Hydraulic Structures

IMPORTANT DATES (render as a timeline component):
- Abstract submission opens: 24 August 2026
- Abstract submission closes: 23 October 2026
- Notification of acceptance: 16 November 2026
- Camera-ready paper submission: 18 January 2026  [NOTE: source document lists this
  date before the acceptance notification date above — flag as `TODO: confirm date
  sequencing with organizing committee`, do not silently "fix" it]
- Early-bird registration deadline: 18 January 2026 [same TODO flag as above]

REGISTRATION FEES (render as a comparison table — Early Bird vs Regular):
| Category                  | Early Bird (up to 18 Jan 2026) | Regular (after 18 Jan 2026) |
|----------------------------|-------------------------------|-------------------------------|
| Academician                | INR 8,000                     | INR 10,000                   |
| Industry Professional      | INR 16,000                    | INR 20,000                   |
| Student                    | INR 5,000                     | INR 6,000                    |
| International Delegate     | USD 120                       | USD 150                      |
Note: fees are inclusive of GST.

SPONSORSHIP TIERS (render as tier cards, most-to-least prominent):
- Platinum Sponsor — INR 3,00,000
  • Full registration for 5 delegates
  • Company name & logo on all promotional material (proceedings, stationery, etc.)
  • Full-page advertisement in the Session Proceedings
  • Dedicated stall for showcasing products
- Golden Sponsor — INR 2,00,000
  • Full registration for 3 delegates
  • Company name & logo on promotional material
  • Half-page advertisement in the Session Proceedings
  • Stall for showcasing products
- Silver Sponsor — INR 1,00,000
  • Full registration for 2 delegates
  • Company name & logo on promotional material
  • Advertisement in the Session Proceedings
  • Stall for showcasing products

COMMITTEE / SPEAKERS / PUBLICATION PARTNER DETAILS: not yet finalized. Use clearly
labeled `TODO:` placeholder content blocks (e.g. "TODO: Add Patron / Organizing
Committee names", "TODO: Add confirmed keynote speakers", "TODO: Confirm journal /
proceedings publication partner") so the layout, cards, and grid are fully built and
ready to receive real data later. Do not invent names, universities, or credentials
for real people.

────────────────────────────────────────────────────────────────────────────
4. REQUIRED PAGES (Next.js App Router — one route per item; do not collapse into
   single-page anchors)
────────────────────────────────────────────────────────────────────────────

/                       Home
/about                  About (conference overview + host institute)
/themes                 Conference Themes
/call-for-papers        Call For Papers (scope, tracks, formatting rules)
/committee              Committee (patrons/organizing/advisory — tabbed or sub-routes)
/speakers               Speakers (keynote/invited, grid + individual profile route)
/registration           Registration (fee table + instructions)
/publication            Publication (proceedings/journal partner, indexing, TODO data)
/dates                  Important Dates (full timeline)
/venue                  Venue (location, travel, map, accommodation)
/downloads              Downloads (brochure, templates, forms)
/sponsors               Sponsors (tiers + confirmed sponsor logos, TODO-safe)
/contact                Contact (form + info + map)

Home must summarize every one of the above sections with a "view more" link into
its dedicated route — never bury unique content only on the homepage.

────────────────────────────────────────────────────────────────────────────
5. REQUIRED COMPONENTS (build as reusable, prop-driven components — no page-specific
   copies of the same UI pattern)
────────────────────────────────────────────────────────────────────────────

Layout: Navbar, MobileNav (responsive slide-in drawer), Footer, AnnouncementBanner
(dismissible, sits above Navbar), Breadcrumbs, ScrollToTop (floating button, appears
after scroll threshold)

Home & content sections: Hero, AboutSection, Timeline (drives Important Dates on both
Home and /dates), ThemeCard (+ grid), SpeakerCard (+ grid + profile header),
CommitteeGrid (+ member card + tab switcher), RegistrationTable, PublicationCard (+
grid), SponsorLogos (+ tier card), DownloadCard (+ grid), ContactForm

Shared primitives: SectionHeading, PageHero (generic banner for inner pages), CTA
Button, AnimatedCard / FadeInSection (Framer Motion wrappers used by all of the above
instead of each component authoring its own motion logic)

Every component must be typed (TypeScript interfaces/props), accept data via props
(never hardcode conference data inside a component file), and be documented with a
short JSDoc comment describing its props.

────────────────────────────────────────────────────────────────────────────
6. FOLDER STRUCTURE
────────────────────────────────────────────────────────────────────────────

Generate the project using this structure exactly (create every listed directory
even if a file starts near-empty with a TODO):

wecare-2027/
├── public/
│   ├── images/{hero,committee,speakers,sponsors,gallery,venue}/
│   └── docs/ (brochure.pdf, paper-template.docx, registration-form.pdf — placeholder
│              files acceptable, clearly named)
├── src/
│   ├── app/
│   │   ├── layout.tsx, page.tsx, globals.css, loading.tsx, not-found.tsx, error.tsx
│   │   ├── about/page.tsx, about/host-institute/page.tsx
│   │   ├── themes/page.tsx
│   │   ├── call-for-papers/page.tsx, call-for-papers/submission-guidelines/page.tsx
│   │   ├── committee/page.tsx, committee/organizing/page.tsx,
│   │   │   committee/advisory/page.tsx, committee/technical/page.tsx
│   │   ├── speakers/page.tsx, speakers/[slug]/page.tsx
│   │   ├── registration/page.tsx, registration/instructions/page.tsx
│   │   ├── publication/page.tsx
│   │   ├── dates/page.tsx
│   │   ├── venue/page.tsx, venue/accommodation/page.tsx
│   │   ├── downloads/page.tsx
│   │   ├── sponsors/page.tsx
│   │   ├── contact/page.tsx
│   │   └── api/contact/route.ts, api/newsletter/route.ts,
│   │       api/announcements/route.ts, api/registration-status/route.ts
│   ├── components/{ui,layout,home,shared,committee,speakers,themes,registration,
│   │   sponsorship,program,venue,gallery,contact,forms}/
│   ├── config/site.ts, config/nav.ts, config/theme.ts
│   ├── data/{themes,committee,speakers,fees,sponsorship-tiers,important-dates,
│   │   publication,downloads}.ts
│   ├── lib/{utils,validations,constants,seo}.ts
│   ├── hooks/{useScrollSpy,useCountdown,useMediaQuery,useInView}.ts
│   └── types/{committee,speaker,theme,sponsorship,publication}.ts
├── content/announcements/  (for future lightweight CMS/MDX use)
├── next.config.ts, tailwind.config.ts, components.json, tsconfig.json, package.json

All conference content (themes, committee, speakers, fees, sponsorship tiers,
dates, publication info, downloads list) MUST live in `src/data/*.ts` as typed
arrays/objects — pages and components only ever import and render this data, never
hardcode it inline. This is a hard requirement, not a suggestion: it is what makes
the site editable later without touching component code.

────────────────────────────────────────────────────────────────────────────
7. BACKEND ARCHITECTURE (no authentication required initially)
────────────────────────────────────────────────────────────────────────────

- `api/contact/route.ts` — validates payload server-side (zod schema shared with the
  client form), sends via an email-service abstraction (create a `lib/email.ts` with
  a placeholder provider function — e.g. Resend/Nodemailer — behind an interface, so
  swapping providers later touches one file only)
- `api/newsletter/route.ts` — same pattern for email signup capture
- `api/announcements/route.ts` — serves announcement-bar content; initially reads
  from `content/announcements/*` (JSON/MDX) but is structured so it could later read
  from a headless CMS or database without changing the route's external contract
- `api/registration-status/route.ts` — placeholder endpoint returning whether
  early-bird/regular window is currently active, computed from `data/important-dates.ts`
  server-side (single source of truth — do not duplicate the date logic client-side)
- Downloads are served as static files from `public/docs/`, listed via
  `data/downloads.ts` (filename, label, filesize, category) — no database needed for
  v1, but the data shape should already look like a future DB row
- Build a thin `lib/db.ts` abstraction (even if it's a no-op / in-memory stub for v1)
  so a real database (Postgres/Mongo) can be introduced later without route handlers
  changing their calling code
- Every route handler must validate input with zod, return typed JSON responses, and
  handle errors with proper HTTP status codes — no silent failures

────────────────────────────────────────────────────────────────────────────
8. CODING STANDARDS
────────────────────────────────────────────────────────────────────────────

- TypeScript strict mode. No `any`. Every component has a typed props interface.
- Server Components by default; add `"use client"` only where interactivity requires
  it (forms, mobile nav, countdown/timeline interactivity, tabs, lightbox, scroll spy,
  scroll-to-top).
- Use shadcn/ui primitives (button, card, tabs, accordion, table, badge, dialog,
  sheet, input, textarea, form) as the base layer — do not hand-roll components that
  shadcn already provides.
- Tailwind only — no inline style objects, no separate CSS files per component. All
  design tokens (colors, spacing, type scale) defined once in `tailwind.config.ts`.
- Consistent file naming: PascalCase for components, camelCase for hooks/utils,
  kebab-case for route folders.
- No prop drilling more than one level — lift shared state or pass data down from the
  page (Server Component) directly.
- Every exported function/component has a one-line JSDoc summary.

────────────────────────────────────────────────────────────────────────────
9. ACCESSIBILITY (WCAG 2.1 AA)
────────────────────────────────────────────────────────────────────────────

- Semantic HTML landmarks (header, nav, main, footer, section with aria-labels)
- All interactive elements keyboard-navigable with visible focus states
- Color contrast ratios meet AA against the defined palette — verify deep blue/teal/
  green combinations against white/off-white backgrounds
- All images require descriptive alt text (use TODO placeholders describing intended
  image content where a real asset isn't provided)
- Form fields have associated labels and accessible error messaging
- Respect `prefers-reduced-motion` for all Framer Motion animations

────────────────────────────────────────────────────────────────────────────
10. SEO & PERFORMANCE
────────────────────────────────────────────────────────────────────────────

- Use the App Router `generateMetadata` per route with unique title/description per
  page (via the `lib/seo.ts` helper), not one global title everywhere
- Open Graph + Twitter card metadata using `config/site.ts` values
- `sitemap.ts` and `robots.ts` at the app root
- Structured data (JSON-LD `Event` schema) on the Home page with conference name,
  dates, and location
- Optimize images via `next/image` with proper sizing/priority on hero images only
- Font loading via `next/font` (no render-blocking external font requests)
- Target Lighthouse 90+ on Performance, Accessibility, Best Practices, SEO

────────────────────────────────────────────────────────────────────────────
11. RESPONSIVENESS
────────────────────────────────────────────────────────────────────────────

- Mobile-first Tailwind breakpoints: base (mobile), sm, md (tablet), lg, xl (desktop)
- Navbar collapses to MobileNav drawer below `md`
- All grids (theme cards, speaker cards, committee grid, sponsor logos) reflow from
  1 column (mobile) → 2 (tablet) → 3–4 (desktop)
- Tables (Registration fee table) become horizontally scrollable or stack into cards
  on mobile — do not let them overflow/break layout
- Test breakpoints explicitly: 375px, 768px, 1024px, 1440px

────────────────────────────────────────────────────────────────────────────
12. DO'S AND DON'TS SUMMARY
────────────────────────────────────────────────────────────────────────────

DO:
- Build every page as a real route with real (or clearly TODO-flagged) content
- Keep all conference data in `src/data/*.ts`, typed, imported by pages/components
- Keep animation subtle and centralized
- Make every component reusable and prop-driven
- Flag any ambiguous or missing data with visible `TODO:` comments/content rather
  than inventing facts

DON'T:
- Don't copy any text, imagery, or logos from the reference websites
- Don't hardcode conference content inside component JSX
- Don't use SaaS/startup visual tropes, neon colors, or glassmorphism overload
- Don't invent committee member names, speaker names, or sponsor names
- Don't collapse the required pages into a single long-scroll homepage
- Don't add authentication/login — explicitly out of scope for v1

────────────────────────────────────────────────────────────────────────────
13. DELIVERY FORMAT
────────────────────────────────────────────────────────────────────────────

Build the project incrementally in this order, and pause for review after each phase
rather than generating everything in one pass:
  Phase 1: Project scaffold + folder structure + config/theme tokens + data files
  Phase 2: Layout components (Navbar, Footer, MobileNav, AnnouncementBanner,
           Breadcrumbs, ScrollToTop) + root layout
  Phase 3: Home page fully assembled from shared/home components
  Phase 4: Remaining content pages, one domain at a time (Themes → Committee →
           Speakers → Call for Papers → Registration → Publication → Sponsors →
           Dates → Venue → Downloads → Contact)
  Phase 5: API routes + form wiring + validation
  Phase 6: SEO metadata, sitemap/robots, accessibility pass, responsive QA pass

After each phase, summarize what was built and list any TODOs/assumptions made
before proceeding to the next phase.
```

---

## PART 2 — SUBSEQUENT STEPS TO FOLLOW FOR A CLEAN BUILD

Pasting the prompt above into Antigravity is the start, not the finish. Follow this sequence to get a coherent, production-ready result instead of a huge unreviewable dump:

### Step 1 — Before you paste it in
- Fill in any real data you already have (confirmed committee names, a real publication/journal partner, a real logo) directly into Section 3 of the prompt so Antigravity doesn't generate `TODO` placeholders for things you can already answer.
- Decide your submission system now (CMT, EasyChair, Microsoft CMT, or a custom form) — the prompt currently treats `/submission` links as a placeholder; give it the real URL/system name if you have one.
- Resolve the date conflict flagged in the prompt (camera-ready and early-bird both listed as 18 Jan 2026, before the 16 Nov 2026 acceptance notification) with the organizing committee before generation, so the timeline component doesn't ship with visibly wrong ordering.

### Step 2 — Run it in phases, not one shot
- Paste the full prompt, but literally stop Antigravity after Phase 1 (scaffold + data files) and review the `src/data/*.ts` files for accuracy before letting it continue — this is the cheapest point to catch a wrong fee number or mislabeled theme.
- After Phase 2 (layout), check the Navbar/Footer against `config/nav.ts` — confirm every one of the 13 required pages actually has a working link before content pages are generated on top of it.
- After Phase 3 (Home), do a visual pass against the "avoid startup/SaaS" and color palette rules before more pages compound the same mistake if it's off-brand.

### Step 3 — Content QA pass
- Search the generated codebase for every `TODO:` marker and turn it into a tracked checklist (committee names, speaker bios, sponsor logos, publication partner) — these are exactly the fields the prompt intentionally left unfilled rather than fabricated.
- Read every page's copy once for tone — confirm nothing reads like a SaaS landing page ("Supercharge your research!") and everything reads like an academic conference.

### Step 4 — Technical verification
- Run `npm run build` and fix any TypeScript/ESLint errors before moving to the next phase — don't let errors accumulate across 13 pages.
- Run Lighthouse on Home, Registration, and one dynamic route (`/speakers/[slug]`) — this catches image-optimization and metadata gaps early rather than at the end.
- Manually test the contact form and newsletter signup end-to-end against the `/api` routes.

### Step 5 — Responsive + accessibility pass
- Test at 375px, 768px, 1024px, 1440px on: Home, Registration (table behavior), Committee (grid reflow), Speakers (card grid + profile route).
- Run an automated accessibility scan (axe DevTools or Lighthouse's a11y audit) on every page, not just Home.

### Step 6 — Before going live
- Replace every placeholder PDF in `public/docs/` with the real brochure/templates.
- Swap the email-service placeholder in `lib/email.ts` for a real provider (Resend, SES, etc.) and add real environment variables.
- Add the real Google Maps embed for the venue and real venue/travel copy.
- Final content review by the organizing committee against the fee table, theme list, and dates — these are the highest-stakes fields to get wrong on a live conference site.

### Step 7 — Handoff for ongoing edits
- Because all content lives in `src/data/*.ts`, give the conference secretariat a short internal doc (or train Claude Code on it) showing how to add a new committee member, speaker, or sponsor by editing one typed array — no component code should need to change for routine updates.
