---
name: wecare-frontend
description: >-
  WECARE 2027 frontend conventions for editing conference content and UI.
  Use when updating themes, speakers, committee, fees, dates, pages, or
  components in this Next.js App Router site.
---

# WECARE Frontend

## Stack

Next.js 16 App Router · TypeScript (strict) · Tailwind CSS v4 · shadcn/ui · Framer Motion

Read `node_modules/next/dist/docs/` before changing Next.js APIs. See `WECARE-2027-Architecture.md` for full structure.

## Content vs config

| Layer | Path | Purpose |
|-------|------|---------|
| Content | `src/data/*.ts` | Conference data (themes, speakers, fees, etc.) |
| Types | `src/types/*.ts` | Interfaces for each data file |
| Config | `src/config/site.ts`, `nav.ts` | Site identity, navigation |
| Design tokens | `src/config/theme.ts`, `src/app/globals.css` | Brand colors, motion variants |

**Rule:** Pages and components import from `src/data/*`. Never hardcode conference content in JSX.

---

## Updating conference themes (`src/data/themes.ts`)

Conference tracks are **not** brand/design tokens. Brand colors live in `config/theme.ts` and `globals.css`.

### Data shape

Defined in `src/types/theme.ts`:

```ts
export interface ThemeTrack {
  id: number;
  title: string;
  description: string;
}
```

Exported array: `themesData` in `src/data/themes.ts`.

### Workflow

1. Edit only `src/data/themes.ts` for add / update / remove / reorder tracks.
2. Keep `id` unique and sequential (1-based).
3. Write a one-line academic `description` per track — consistent tone, no marketing fluff.
4. Do **not** change `ThemeCard`, page layouts, or nav for routine theme edits.

### Consumers (auto-update from `themesData`)

| File | Usage |
|------|-------|
| `src/app/themes/page.tsx` | Full grid via `ThemeCard` |
| `src/app/page.tsx` | Home preview: `slice(0, 6)` list + `slice(0, 9)` cards; `themesData.length` for counts |
| `src/app/call-for-papers/page.tsx` | Full track grid on Scope & Themes |

Nav link `/themes` is in `src/config/nav.ts` — no data import.

### Optional copy sync

If the track **count** changes, update hardcoded count text:

- `src/app/themes/page.tsx` — `PageHero` description (currently references track count)

Counts elsewhere use `themesData.length` dynamically.

### Example — add a track

```ts
{
  id: 15,
  title: "Smart Water Infrastructure",
  description: "Sensor networks, digital twins, and data-driven operations for urban water systems.",
},
```

### Example — edit existing track

Change `title` and/or `description` only. Preserve `id` unless removing and renumbering.

### Do not

- Hardcode theme names in `ThemeCard`, `page.tsx`, or other components
- Edit `src/config/theme.ts` for conference track changes (that file is brand colors + Framer Motion)
- Invent facts beyond the organizing committee's approved track list

---

## Other content files (same pattern)

| File | Type | Primary route |
|------|------|---------------|
| `data/speakers.ts` | `Speaker` | `/speakers`, `/speakers/[slug]` |
| `data/committee.ts` | committee types | `/committee/*` |
| `data/fees.ts` | fee categories | `/registration` |
| `data/important-dates.ts` | dates | `/dates`, home timeline |
| `data/sponsorship-tiers.ts` | tiers | `/sponsors` |
| `data/downloads.ts` | download metadata | `/downloads` |

One edit in `data/*` updates every page that imports it.

---

## Component rules

- **Server Components by default** — pages import data and pass props.
- **`"use client"`** only for forms, mobile nav, motion triggers, tabs, countdown.
- Use `AnimatedCard` / `FadeInSection` for motion — not inline `motion.div` in domain components.
- Use Tailwind tokens (`brand-primary`, `brand-secondary`, etc.) — no hardcoded hex in components.
- shadcn/ui primitives in `src/components/ui/` as the base layer.

---

## Verification after theme edits

```bash
npm run build
```

Confirm `/themes`, `/`, and `/call-for-papers` render the updated tracks.
