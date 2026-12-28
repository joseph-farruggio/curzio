# Parliamo Italiano — curzio.com

Static Astro site for **Parliamo Italiano** teaching materials by Curzio Caravati (Kenosha, WI).

## Commands

```bash
npm install
npm run dev
npm run build
```

## Structure

| Route | Purpose |
|-------|---------|
| `/` | Homepage — brand, method teaser, In Vacanza, sponsors CTA |
| `/method` | Teaching approach (must-read before scheduling) |
| `/lessons` | Series index |
| `/lessons/[series]` | Series + lesson list |
| `/lessons/[series]/[number]` | Printable lesson HTML |
| `/sponsors` | Sponsor thank-you page |

## Content editing

- Site brand & contact: `src/data/site.ts`
- Sponsors: `src/data/sponsors.ts` (logos go in `public/images/sponsors/` when available)
- Lessons: `src/data/lessons.ts` — renumber by changing `number` and reordering the `lessons` array
- Lesson PDFs: `public/lessons/` — set `pdf` on a lesson to `/lessons/<filename>.pdf`

## Design

Warm cream canvas, Italian flag green/red accents, Fraunces + Source Serif/Sans. Homepage is personal and conversational — portrait, text-to-book CTAs, practical facts, how-lessons-work, about Curzio.

Rate placeholder lives in `src/data/site.ts` as `rate` (`$XX an hour` until set).
