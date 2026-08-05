---
name: wecare-backend
description: >-
  WECARE 2027 backend conventions for API routes, validation, and data
  architecture. Use when adding or changing API routes, forms, email, or
  migrating static content (themes, speakers, etc.) to dynamic sources.
---

# WECARE Backend

## Architecture (v1)

Static-first: conference content lives in `src/data/*.ts`. API routes handle forms and dynamic reads only.

| Route | Purpose | Data source |
|-------|---------|-------------|
| `api/contact/route.ts` | Contact form POST | `lib/validations.ts` + `lib/email.ts` |
| `api/newsletter/route.ts` | Email signup POST | `lib/validations.ts` + `lib/email.ts` |
| `api/announcements/route.ts` | Banner text GET | `content/announcements/latest.json` |
| `api/registration-status/route.ts` | Early-bird window GET | `data/important-dates.ts` |

Downloads: static files in `public/docs/`, metadata in `data/downloads.ts`.

`lib/db.ts` is an in-memory stub for future Postgres/Mongo — routes must not depend on it for themes.

---

## Conference themes — backend role (v1)

**There is no themes API route.** Themes are served at build time via:

```
src/data/themes.ts  →  imported by Server Component pages  →  HTML
```

### When asked to update themes

1. Edit `src/data/themes.ts` only (see `wecare-frontend` skill).
2. Do **not** add an API route unless explicitly requested.
3. Do **not** duplicate theme arrays in route handlers or `lib/`.

### Future CMS / API migration

To serve themes from a database or headless CMS later:

1. Add `api/themes/route.ts` returning `ThemeTrack[]` JSON.
2. Replace the static export in `src/data/themes.ts` with a fetch wrapper:

```ts
// Future pattern — do not implement without explicit request
import type { ThemeTrack } from "@/types/theme";

export async function getThemesData(): Promise<ThemeTrack[]> {
  const res = await fetch(`${process.env.SITE_URL}/api/themes`, {
    next: { revalidate: 3600 },
  });
  return res.json();
}
```

3. Update consuming pages to `await getThemesData()` instead of importing `themesData`.
4. Keep `src/types/theme.ts` as the contract — API response must match `ThemeTrack[]`.
5. Components (`ThemeCard`) and types stay unchanged.

---

## Route handler standards

Every handler must:

1. Validate input with **zod** (`lib/validations.ts` — share schemas with client forms).
2. Return typed JSON with correct HTTP status codes.
3. Never silently swallow errors.
4. Keep business logic out of components — dates, email, file reads live in `lib/` or the route.

### Validation pattern

```ts
import { contactFormSchema } from "@/lib/validations";

const parsed = contactFormSchema.safeParse(body);
if (!parsed.success) {
  return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
}
```

### Email abstraction

Use `lib/email.ts` — swap Resend/Nodemailer/SES in one place. Route handlers call the interface, not a provider directly.

---

## Announcements pattern (file-backed dynamic content)

`api/announcements/route.ts` reads `content/announcements/latest.json`:

```json
{ "text": "Abstract submission deadline extended to 30 October 2026." }
```

This is the template for future lightweight CMS content — external contract `{ text: string }`, internal source swappable.

---

## Registration status pattern (computed from data)

`api/registration-status/route.ts` derives early-bird vs regular from `data/important-dates.ts` server-side. **Single source of truth** — never duplicate date logic on the client.

Apply the same principle if themes ever need server-computed fields (e.g. `isOpenForSubmission` per track): compute in the route from authoritative data, not in components.

---

## Adding a themes API (only when requested)

Checklist:

- [ ] `src/types/theme.ts` — confirm or extend `ThemeTrack`
- [ ] `src/app/api/themes/route.ts` — GET returns `ThemeTrack[]`
- [ ] `src/data/themes.ts` — become fetch wrapper or re-export from DB layer
- [ ] `src/lib/db.ts` or new repository module — persistence
- [ ] Update pages: `themes/page.tsx`, `page.tsx`, `call-for-papers/page.tsx`
- [ ] `npm run build` — all three routes must render

Until then, theme updates are **frontend data edits only**.

---

## Verification

```bash
npm run build
```

For API changes, test endpoints:

```bash
curl http://localhost:3000/api/announcements
curl http://localhost:3000/api/registration-status
```

For form routes, POST with valid and invalid payloads; expect 400 on validation failure.
