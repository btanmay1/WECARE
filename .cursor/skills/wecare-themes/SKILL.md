---
name: wecare-themes
description: >-
  Update WECARE 2027 conference theme tracks in src/data/themes.ts. Use when
  the user mentions WECARE_themes, conference themes, tracks, themes.ts, or
  wants to add, edit, remove, or reorder theme cards.
---

# WECARE Themes

Single source of truth for conference tracks: **`src/data/themes.ts`**.

Do **not** edit `src/config/theme.ts` for this — that file is brand colors and motion variants.

## Data shape

`src/types/theme.ts`:

```ts
export interface ThemeTrack {
  id: number;
  title: string;
  description: string;
}
```

Export: `themesData: ThemeTrack[]`

## Workflow

1. Edit only `src/data/themes.ts`.
2. Keep `id` unique and sequential (1-based).
3. Keep each `description` to one academic line — no marketing tone.
4. Do not change `ThemeCard`, pages, or nav for routine track edits.
5. If track **count** changes, sync hardcoded copy in `src/app/themes/page.tsx` (`PageHero` description). Home and CFP use `themesData.length` / map automatically.

## Consumers (auto-update)

| File | Usage |
|------|-------|
| `src/app/themes/page.tsx` | Full grid |
| `src/app/page.tsx` | Preview list (`slice(0, 6)`) + cards (`slice(0, 9)`) |
| `src/app/call-for-papers/page.tsx` | Full track list |

No themes API in v1 — Server Components import `themesData` directly. See `wecare-backend` only if migrating to CMS/API.

## Operations

**Add**

```ts
{
  id: 15,
  title: "Track Title",
  description: "One-line academic descriptor.",
},
```

**Edit** — change `title` and/or `description`; preserve `id` unless renumbering after a delete.

**Remove** — delete the object; renumber remaining `id`s sequentially if desired.

**Reorder** — move objects in the array; update `id`s to match display order.

## Verify

```bash
npm run build
```

Spot-check `/themes`, `/`, and `/call-for-papers`.
