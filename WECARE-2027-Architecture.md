# WECARE 2027 — Frontend Architecture Blueprint

**Conference:** WECARE 2027 — *Water, Environment, Circular Economy, Adaptation, Restoration & Ecology*
**Host reference tone:** SCOPE 2025 (IIT Kanpur) information architecture + AIDL‑HCSY (Thapar) visual polish, rebuilt with a modern stack.
**Stack:** Next.js 15 (App Router) · TypeScript · Tailwind CSS · shadcn/ui · Framer Motion
**Build tools:** Antigravity + Claude Code — this document is the spec both will follow.

No code is included below by design — this is the map you (or Claude Code / Antigravity) will build from.

---

## 1. Folder Structure

```
wecare-2027/
├── public/
│   ├── images/
│   │   ├── hero/
│   │   ├── committee/
│   │   ├── sponsors/
│   │   ├── gallery/
│   │   └── venue/
│   ├── docs/                     # downloadable PDFs
│   │   ├── brochure.pdf
│   │   ├── paper-template.docx
│   │   ├── registration-form.pdf
│   │   └── camera-ready-guidelines.pdf
│   ├── favicon.ico
│   └── logo.svg
│
├── src/
│   ├── app/                                  # Next.js 15 App Router
│   │   ├── layout.tsx                        # root layout (fonts, providers, Navbar/Footer)
│   │   ├── page.tsx                          # Home
│   │   ├── globals.css
│   │   ├── loading.tsx
│   │   ├── not-found.tsx
│   │   ├── error.tsx
│   │   │
│   │   ├── about/
│   │   │   ├── page.tsx                      # About the Conference
│   │   │   └── host-institute/page.tsx       # About TIET / host body
│   │   │
│   │   ├── themes/
│   │   │   └── page.tsx                      # Conference tracks/themes
│   │   │
│   │   ├── committee/
│   │   │   ├── page.tsx                      # Overview / patrons
│   │   │   ├── organizing/page.tsx
│   │   │   ├── advisory/page.tsx
│   │   │   └── technical/page.tsx
│   │   │
│   │   ├── speakers/
│   │   │   ├── page.tsx                      # Keynote & invited speakers listing
│   │   │   └── [slug]/page.tsx                # Individual speaker profile (dynamic)
│   │   │
│   │   ├── call-for-papers/
│   │   │   ├── page.tsx                      # CFP overview + guidelines
│   │   │   └── submission-guidelines/page.tsx
│   │   │
│   │   ├── submission/
│   │   │   └── page.tsx                      # Submission portal / CMT link + instructions
│   │   │
│   │   ├── registration/
│   │   │   ├── page.tsx                      # Fee table + registration CTA
│   │   │   └── instructions/page.tsx
│   │   │
│   │   ├── sponsorship/
│   │   │   └── page.tsx                      # Sponsorship tiers (Platinum/Gold/Silver)
│   │   │
│   │   ├── program/
│   │   │   └── page.tsx                      # Schedule / agenda (tabs per day)
│   │   │
│   │   ├── dates/
│   │   │   └── page.tsx                      # Important dates (also shown as widget on Home)
│   │   │
│   │   ├── venue/
│   │   │   ├── page.tsx                      # Venue + travel + map
│   │   │   └── accommodation/page.tsx
│   │   │
│   │   ├── gallery/
│   │   │   └── page.tsx                      # Past-edition / campus photos
│   │   │
│   │   ├── downloads/
│   │   │   └── page.tsx                      # Templates, brochure, forms
│   │   │
│   │   ├── contact/
│   │   │   └── page.tsx
│   │   │
│   │   └── api/
│   │       ├── contact/route.ts              # Contact form handler
│   │       ├── newsletter/route.ts           # Email signup
│   │       └── announcements/route.ts        # Optional: serve CMS announcements
│   │
│   ├── components/
│   │   ├── ui/                               # shadcn/ui primitives (button, card, dialog, tabs, accordion, table, badge, etc.)
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   ├── MobileNav.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── TopAnnouncementBar.tsx        # scrolling "important notice" strip
│   │   │   └── Breadcrumbs.tsx
│   │   │
│   │   ├── home/
│   │   │   ├── HeroSection.tsx
│   │   │   ├── AboutSnippet.tsx
│   │   │   ├── ImportantDatesWidget.tsx
│   │   │   ├── ThemesPreview.tsx
│   │   │   ├── KeynoteSpeakersPreview.tsx
│   │   │   ├── SponsorsStrip.tsx
│   │   │   ├── StatsCounter.tsx              # e.g. submissions, countries, delegates
│   │   │   └── CountdownTimer.tsx            # to conference start date
│   │   │
│   │   ├── shared/
│   │   │   ├── SectionHeading.tsx
│   │   │   ├── PageHero.tsx                  # generic banner for inner pages
│   │   │   ├── CTAButton.tsx
│   │   │   ├── AnimatedCard.tsx              # Framer Motion wrapper card
│   │   │   ├── FadeInSection.tsx             # Framer Motion scroll-reveal wrapper
│   │   │   ├── PDFDownloadCard.tsx
│   │   │   ├── EmptyState.tsx
│   │   │   └── LoadingSpinner.tsx
│   │   │
│   │   ├── committee/
│   │   │   ├── CommitteeMemberCard.tsx
│   │   │   ├── CommitteeGrid.tsx
│   │   │   └── CommitteeTabs.tsx             # switch Organizing/Advisory/Technical
│   │   │
│   │   ├── speakers/
│   │   │   ├── SpeakerCard.tsx
│   │   │   └── SpeakerProfileHeader.tsx
│   │   │
│   │   ├── themes/
│   │   │   ├── ThemeCard.tsx
│   │   │   └── ThemeAccordion.tsx
│   │   │
│   │   ├── registration/
│   │   │   ├── FeeTable.tsx
│   │   │   ├── FeeCategoryCard.tsx
│   │   │   └── RegistrationSteps.tsx
│   │   │
│   │   ├── sponsorship/
│   │   │   ├── SponsorTierCard.tsx
│   │   │   └── SponsorBenefitsTable.tsx
│   │   │
│   │   ├── program/
│   │   │   ├── ScheduleTabs.tsx              # Day 1 / Day 2
│   │   │   ├── ScheduleRow.tsx
│   │   │   └── SessionCard.tsx
│   │   │
│   │   ├── venue/
│   │   │   ├── VenueMap.tsx
│   │   │   ├── TravelInfoCard.tsx
│   │   │   └── AccommodationCard.tsx
│   │   │
│   │   ├── gallery/
│   │   │   ├── GalleryGrid.tsx
│   │   │   └── Lightbox.tsx
│   │   │
│   │   ├── contact/
│   │   │   ├── ContactForm.tsx
│   │   │   ├── ContactInfoCard.tsx
│   │   │   └── MapEmbed.tsx
│   │   │
│   │   └── forms/
│   │       ├── NewsletterForm.tsx
│   │       └── FormField.tsx                 # generic labeled input wrapper (react-hook-form)
│   │
│   ├── config/
│   │   ├── site.ts                           # name, dates, venue, socials
│   │   ├── nav.ts                            # nav + footer link structures
│   │   └── theme.ts                          # brand colors / Tailwind design tokens
│   │
│   ├── data/                                 # static content-as-data (typed)
│   │   ├── themes.ts
│   │   ├── committee.ts
│   │   ├── speakers.ts
│   │   ├── fees.ts
│   │   ├── sponsorship-tiers.ts
│   │   ├── important-dates.ts
│   │   ├── program.ts
│   │   ├── faq.ts
│   │   └── gallery.ts
│   │
│   ├── lib/
│   │   ├── utils.ts                          # cn(), formatDate(), etc.
│   │   ├── validations.ts                    # zod schemas (contact form, newsletter)
│   │   ├── constants.ts
│   │   └── seo.ts                            # metadata generator helper
│   │
│   ├── hooks/
│   │   ├── useScrollSpy.ts                   # active nav highlighting
│   │   ├── useCountdown.ts
│   │   ├── useMediaQuery.ts
│   │   └── useInView.ts                      # Framer Motion trigger helper
│   │
│   └── types/
│       ├── committee.ts
│       ├── speaker.ts
│       ├── theme.ts
│       ├── program.ts
│       └── sponsorship.ts
│
├── content/                                  # optional: MDX/JSON if you later add a lightweight CMS
│   └── announcements/
│
├── .env.local
├── next.config.ts
├── tailwind.config.ts
├── components.json                           # shadcn/ui config
├── tsconfig.json
└── package.json
```

**Why this shape:** every content type that changes independently (committee members, speakers, fees, themes, dates) lives in `src/data/` as typed arrays/objects — not hardcoded inside JSX. Pages become thin composition layers; components stay dumb and reusable; only `data/` changes as the conference progresses (new speakers added, dates updated, sponsors added).

---

## 2. Component Inventory

### Layout (global, used on every page)
| Component | Responsibility |
|---|---|
| `Navbar` | Logo, primary nav, "Register Now" CTA, mobile trigger |
| `MobileNav` | Slide-in drawer nav (Framer Motion) |
| `TopAnnouncementBar` | Dismissible strip for urgent notices (e.g. deadline extended) |
| `Footer` | Sitemap links, contact snippet, socials, host-institute credit |
| `Breadcrumbs` | Auto-generated from route segments for inner pages |

### Home-page-only sections
| Component | Responsibility |
|---|---|
| `HeroSection` | Title, theme tagline, dates, venue, primary CTAs, animated background |
| `CountdownTimer` | Live countdown to 25 March 2027 |
| `AboutSnippet` | 2–3 line summary + "Read more" → `/about` |
| `ImportantDatesWidget` | Compact timeline card, mirrors `/dates` |
| `ThemesPreview` | Grid of top themes, "View all" → `/themes` |
| `KeynoteSpeakersPreview` | Carousel/grid, "View all" → `/speakers` |
| `StatsCounter` | Animated counters (countries, submitted papers, past editions) |
| `SponsorsStrip` | Logo marquee, tier-agnostic |

### Shared / cross-page primitives
| Component | Responsibility |
|---|---|
| `PageHero` | Reusable inner-page banner (title + breadcrumb + background) |
| `SectionHeading` | Consistent kicker + heading + subtext pattern |
| `AnimatedCard` / `FadeInSection` | Framer Motion wrappers — scroll-triggered fade/slide, used everywhere instead of duplicating motion props |
| `CTAButton` | Wraps shadcn `Button` with consistent variants (primary/outline/ghost) |
| `PDFDownloadCard` | Icon + filename + size + download button, used in Downloads & CFP pages |
| `EmptyState`, `LoadingSpinner` | Fallbacks for async/data-empty states |

### Domain-specific
| Domain | Components |
|---|---|
| Committee | `CommitteeTabs`, `CommitteeGrid`, `CommitteeMemberCard` |
| Speakers | `SpeakerCard`, `SpeakerProfileHeader` |
| Themes | `ThemeCard`, `ThemeAccordion` |
| Registration | `FeeTable`, `FeeCategoryCard`, `RegistrationSteps` |
| Sponsorship | `SponsorTierCard`, `SponsorBenefitsTable` |
| Program | `ScheduleTabs`, `ScheduleRow`, `SessionCard` |
| Venue | `VenueMap`, `TravelInfoCard`, `AccommodationCard` |
| Gallery | `GalleryGrid`, `Lightbox` |
| Contact | `ContactForm`, `ContactInfoCard`, `MapEmbed` |
| Forms | `NewsletterForm`, `FormField` |

All domain components accept typed props sourced from `src/data/*.ts` — none fetch or hardcode content internally, which is what makes them reusable across Home previews *and* their full dedicated pages.

---

## 3. Page Inventory (routes)

| Route | Purpose | Key data source |
|---|---|---|
| `/` | Home — hero, snapshot of every section below | multiple `data/*` files |
| `/about` | Conference overview, motivation, scope | static copy |
| `/about/host-institute` | About the organizing institute | static copy |
| `/themes` | Full list of tracks/themes | `data/themes.ts` |
| `/committee` | Patrons / chief guests overview | `data/committee.ts` |
| `/committee/organizing` | Organizing committee | `data/committee.ts` |
| `/committee/advisory` | Advisory board | `data/committee.ts` |
| `/committee/technical` | Technical program committee | `data/committee.ts` |
| `/speakers` | Keynote/invited speaker grid | `data/speakers.ts` |
| `/speakers/[slug]` | Individual speaker bio page | `data/speakers.ts` |
| `/call-for-papers` | CFP scope, tracks, formatting rules | `data/themes.ts` + static |
| `/call-for-papers/submission-guidelines` | Manuscript formatting, templates | static + `public/docs` |
| `/submission` | Link/instructions to CMT (or chosen submission system) | static |
| `/registration` | Fee table (Academician/Industry/Student/International), early-bird vs regular | `data/fees.ts` |
| `/registration/instructions` | Payment steps, invoicing, GST notes | static |
| `/sponsorship` | Platinum/Gold/Silver tiers with benefits | `data/sponsorship-tiers.ts` |
| `/program` | Day-wise schedule | `data/program.ts` |
| `/dates` | Important dates timeline | `data/important-dates.ts` |
| `/venue` | Location, map, travel directions | static + `VenueMap` |
| `/venue/accommodation` | Hotel/hostel options | static |
| `/gallery` | Photos (past editions/campus) | `data/gallery.ts` |
| `/downloads` | Brochure, templates, forms | `public/docs` |
| `/contact` | Contact form + info + map | `ContactForm` → `/api/contact` |
| `*` (not-found) | 404 | — |

This mirrors SCOPE's depth (dedicated committee/theme/registration/sponsorship pages rather than one long scroll) while each section is a **route**, not a modal or same-page anchor — better for SEO, sharing direct links (e.g. sending `/registration` straight to a sponsor), and Antigravity/Claude Code generating each page independently without merge conflicts.

---

## 4. Data Flow

**Model: static-first, typed-data-driven, progressively upgradable to a CMS/API — no prop-drilling, no redundant fetching.**

1. **Single source of truth per content type.** Every domain (`themes`, `committee`, `speakers`, `fees`, `sponsorship-tiers`, `important-dates`, `program`, `gallery`) is defined once in `src/data/*.ts` as a typed array (interfaces live in `src/types/*.ts`). Example: `fees.ts` exports `FeeCategory[]`; both `/registration`'s `FeeTable` and any Home teaser import from the same array — never duplicated inline JSX.

2. **Server Components by default.** Since Next.js 15's App Router pages are Server Components, each page (`page.tsx`) imports the relevant `data/*.ts` array directly at build/request time and passes it as props to presentational components (`CommitteeGrid`, `FeeTable`, etc.). No client-side fetching needed for content that doesn't change per-user.

3. **Client Components only where interaction requires it.** Anything using `useState`, Framer Motion triggers, or browser APIs is isolated and marked `"use client"` — e.g. `MobileNav`, `CountdownTimer`, `ScheduleTabs`, `Lightbox`, `ContactForm`, `NewsletterForm`, `useScrollSpy`-driven nav highlighting. This keeps the bulk of the site static/SSR (fast, SEO-friendly) and only hydrates what truly needs JS.

4. **Forms flow through Route Handlers.** `ContactForm` and `NewsletterForm` are client components that `POST` to `app/api/contact/route.ts` / `app/api/newsletter/route.ts`. Validation happens twice: client-side via a shared `zod` schema in `lib/validations.ts` (instant feedback) and server-side in the route handler (source of truth) before forwarding to email service / Sheet / DB.

5. **Config vs. Data separation.**
   - `config/site.ts` — identity constants (name, dates, venue, social links) referenced by `metadata` (SEO), `Footer`, `HeroSection`.
   - `config/nav.ts` — single array driving `Navbar`, `MobileNav`, and `Footer` link columns, so adding a page updates navigation everywhere from one edit.
   - `data/*.ts` — actual conference content (the "what", not the "where it's linked").

6. **Growth path to a CMS.** Because every page already consumes typed arrays rather than inline content, swapping `data/committee.ts`'s static export for a `fetch()` call to a headless CMS (Sanity/Strapi) or a Google Sheet-backed API route later requires touching only `src/data/*.ts` — zero changes to components or pages. This is what makes the architecture "scalable": content editors (conference secretariat) could eventually update committee/speakers/dates without a developer touching component code.

7. **Cross-page reuse example (concrete trace):**
   `data/important-dates.ts` → imported by `app/dates/page.tsx` (full timeline) **and** by `components/home/ImportantDatesWidget.tsx` (compact Home preview) **and** by `TopAnnouncementBar` (to auto-detect "deadline extended" state). One edit to the array updates all three surfaces — this is the pattern to replicate for themes, fees, and speakers.

8. **Animation flow.** Framer Motion is not sprinkled per-component; `FadeInSection`/`AnimatedCard` in `components/shared/` centralize the motion variants (fade+slide-up, stagger children). Domain components (`ThemeCard`, `SpeakerCard`, `CommitteeMemberCard`) are wrapped by these, not authoring their own `motion.div` logic — one place to tune easing/duration site-wide.

---

## 5. How this maps to your build workflow

- **Antigravity**: use this doc as the project brief/spec — folder structure and component contracts (props via `types/*.ts`) let it scaffold files without ambiguity.
- **Claude Code**: feed it one section at a time (e.g. "build `components/registration/FeeTable.tsx` using `data/fees.ts` and the shadcn `table` + `badge` primitives") rather than asking for the whole site in one shot — this structure is deliberately chunked for that.
- Populate `src/data/fees.ts`, `themes.ts`, and `important-dates.ts` first from the WECARE 2027 details doc — those three unblock the Home, Registration, and Call-for-Papers pages, which are the highest-traffic routes on a conference site.
