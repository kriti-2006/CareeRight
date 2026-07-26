# CareerRight

A premium career-guidance platform — a featured book, an interactive career
recommendation quiz, supporting editorial pages, and a content-management
dashboard. Built with Next.js (App Router), React, Tailwind CSS, and Framer
Motion.

---

## Quick start

```bash
# 1. Install dependencies
npm install

# 2. (Optional) add database credentials
cp .env.example .env.local   # then fill in Firebase / Supabase keys

# 3. Run the dev server
npm run dev
```

Open http://localhost:3000.

> The app runs fully **without any credentials** — content comes from bundled
> seed data and the dashboard is interactive via local storage. Add keys to go
> live with a real database.

---

## What's inside

| Route             | Description                                             |
| ----------------- | ------------------------------------------------------- |
| `/`               | Premium landing page (hero, book, quiz, previews)       |
| `/about`          | Mission, story, values, team                            |
| `/book`           | Book showcase with a cinematic 3D open-book animation   |
| `/quiz`           | 8-question career quiz with a personalized result       |
| `/blogs`          | Journal listing + `/blogs/[slug]` article pages         |
| `/stories`        | Career-journey stories                                  |
| `/testimonials`   | Social proof                                            |
| `/contact`        | Premium contact form                                    |
| `/privacy`, `/terms` | Legal pages                                          |
| `/dashboard`      | Admin CMS: overview, blogs, stories, testimonials, book, submissions, analytics |

---

## Architecture

### Design system

- **Tokens** live in `tailwind.config.ts` (colors, radii, shadows, easing) and
  `app/globals.css` (component classes, 3D helpers, reduced-motion).
- **Type**: _Bricolage Grotesque_ (display) + _Inter_ (body) + _Fraunces_
  (editorial accents), loaded with `next/font`.
- **UI primitives** in `components/ui` (Button, Card, Badge, Container,
  SectionHeading, Reveal).

### Data layer — Firebase primary, Supabase mirror

```
UI ──► services/dataService.ts ──► services/firestoreRepo.ts ──► Firebase (source of truth)
                │                              └────────────► services/sync.ts ──► Supabase (mirror)
                └──► local store (seed data + localStorage) ── always available
```

- **`lib/firebase.ts` / `lib/supabase.ts`** — clients that initialize only when
  credentials are present (`firebaseEnabled` / `supabaseEnabled`).
- **`services/dataService.ts`** — the single API the UI uses (`list`, `upsert`,
  `remove`, `setStatus`, `submitQuizResult`, `getAnalytics`). Writes are local-
  first and mirror to Firebase/Supabase best-effort when configured.
- **`services/firestoreRepo.ts`** — CRUD against Firestore (the primary path).
- **`services/sync.ts`** — mirrors every write into Supabase. Swap the body for
  your real table upserts; it's a no-op without keys.

Entities supported: `blogs`, `stories`, `testimonials`, `books`, `submissions`.

### Folder structure

```
app/
  (marketing)/        # public site — shares Navbar + Footer
    page.tsx          # home
    about, book, quiz, blogs, stories, testimonials, contact, privacy, terms
  dashboard/          # admin CMS — its own sidebar layout
  layout.tsx          # root: fonts + metadata
components/
  ui/                 # design-system primitives
  layout/             # PageHeader, LegalPage
  home/               # hero and landing sections
  book/               # BookCover3D (the signature animation)
  quiz/               # QuizExperience (the quiz engine + result)
  dashboard/          # Sidebar, ContentManager, Stats, header
data/                 # seed content + quiz model
hooks/                # useCollection (reactive store access)
lib/                  # firebase, supabase, utils
services/             # data + sync layer
```

---

## Signature moments

- **The opening book** (`components/book/BookCover3D.tsx`) — a hardcover that
  swings open on its spine with fanning pages and a revealed spread, built with
  CSS 3D transforms + Framer Motion. Respects `prefers-reduced-motion`.
- **The quiz result** (`components/quiz/QuizExperience.tsx`) — an animated fit
  ring, dimension breakdown, roles, strengths, and next steps.

---

## Going live with a database

1. Create a Firebase project → enable Firestore. Add the `NEXT_PUBLIC_FIREBASE_*`
   keys to `.env.local`.
2. Create a Supabase project → add tables matching the entities above (with an
   `id text primary key`). Add `NEXT_PUBLIC_SUPABASE_*` keys.
3. That's it — `dataService` will start reading/writing Firebase and mirroring
   to Supabase automatically. No component changes required.

---

## Accessibility & polish

- Keyboard-visible focus rings, semantic landmarks, and `alt` text.
- `prefers-reduced-motion` disables non-essential animation.
- Responsive from mobile to desktop.

_Sample content is illustrative. Replace copy, imagery, and legal text before
launch._
