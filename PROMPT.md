# Prompt for Claude Code

Paste everything below the line into Claude Code, run from inside this folder.

---

Build a small, fast, static marketing website for a holiday cottage that is booked through Airbnb. This folder contains everything you need:

- `DETAILS.md` – facts, copy decisions and host-supplied content. **Treat it as the source of truth.** Where a field is blank, do not invent anything: leave a visible placeholder in square brackets (e.g. `[XX] min`) and add an HTML comment `<!-- TODO(DETAILS.md: field name) -->`.
- `photos/` – the host's own photographs, named by subject.
- `design-reference/` – the approved design as three `.dc.html` files (`Main`, `GettingHere`, `LocalGuide`). They were made in a design-canvas tool and use its runtime (`<x-dc>`, `{{holes}}`, `<sc-if>`, `DCLogic`), so **do not copy that runtime**. Use them as the reference for layout, copy, colours, spacing and the map's SVG geometry, and rebuild the pages as clean, standard HTML/CSS/JS.

## Stack

- Astro (latest stable), static output, no UI framework. Vanilla JS for the one interactive component.
- Astro's built-in image optimisation (`astro:assets`) for every photo: responsive `srcset`, WebP/AVIF, explicit width/height, `loading="lazy"` except the hero.
- Self-host the fonts (Fontsource packages) instead of loading Google Fonts.
- Deploy target: see `DETAILS.md` → Hosting. Add the matching config and a short `README.md` explaining how to run, build and deploy.

## Pages and routes

| Route | `<title>` | Meta description |
|---|---|---|
| `/` | Canalside Holiday Cottage in Stratford-upon-Avon | Stay in a detached two-bedroom canalside cottage in Stratford-upon-Avon, five minutes’ walk from Stratford Parkway. Explore the cottage and check dates on Airbnb. |
| `/getting-here/` | Getting to the Cottage from Stratford Parkway Station | Walking directions from Stratford Parkway station to our canalside cottage, arrival information for drivers, and the two walking routes into Stratford-upon-Avon. |
| `/local-guide/` | A Car-Free Weekend in Stratford-upon-Avon | A two-day, car-free itinerary for Stratford-upon-Avon from Stratford Parkway: canal walks, a theatre evening and a Sunday walk to Wilmcote, with our own local recommendations. |

Navigation on every page: **The Cottage** (`/`) · **Getting Here** · **Local Guide** · **Check Dates** (pill button → Airbnb). Mark the current page with `aria-current="page"`. Footer repeats the links.

Every "Check dates" / "Check Dates" / "Message the hosts" link goes to the Airbnb URL in `DETAILS.md`, with **no** preselected dates or guest numbers, opening in the same tab.

## Design system

Recreate exactly from the reference files:

- Colours: page ground `#F7F1E5` (warm cream), raised surfaces `#FFFBF3`, rules `#E2D8C3`, dashed placeholder border `#B9AE96`, ink `#1F2328`, body text `#3E444C`, muted `#4E5560`, canal blue `#1D3B57` (primary/buttons/links), route accent `#B4562F`, map water `#C3D3E0`. On canal-blue sections use `#FFFFFF` headings and `#DCE5EE` body.
- Type: **Fraunces** (400, 600) for headings; **DM Sans** (400, 500, 600) for everything practical – body, nav, captions, directions, buttons; **Caveat** (500, 700) only for the small handwritten notes. Base 17px, line-height 1.6. Headings use `clamp()` as in the reference.
- Small hand-drawn touches: the wavy SVG underline under the hero heading, Caveat notes (“↑ the front door, from the courtyard”), dashed borders on placeholders.
- Layout: max content width 1200px, 24px side padding. Must work well from 360px wide upwards; test at 360, 768 and 1440.
- Buttons: pill shape, min 48px tall (44px in the header). Visible focus styles on every interactive element.

## Homepage sections (in order – copy is in `design-reference/Main.dc.html`)

1. Hero: Caveat kicker, H1 “A little canalside cottage in Stratford-upon-Avon”, intro paragraph, buttons “Check dates on Airbnb” and “Look around the cottage” (anchor to section 3), linked Airbnb rating line (values from `DETAILS.md`). Hero image `01-hero-cottage-from-courtyard`.
2. At-a-glance strip: Sleeps up to 4 · 1 double and 1 twin · Private patio · 2 free parking spaces.
3. **Look around the cottage** – photo tour with numbered captions: living space (`04`), kitchen (`07`), double room (`09`), twin room (`10`), patio (`02`), plus the dashed “Worth knowing” card about the steep stairs and downstairs shower room.
4. **Which way from the garden gate?** – the interactive map (spec below).
5. **A weekend in Stratford** – canal-blue band, teaser linking to `/local-guide/`, photo `14`.
6. **The old spa and its gardens** – photo `19`, caption on private vs shared spaces, history copy.
7. **Plan your stay** – six fact blocks (beds, stairs, parking, EV charging, pets & smoking, longer stays) and the big “Check dates on Airbnb” button with the handwritten sign-off.

## Interactive map component (“Which way from the garden gate?”)

Build as one self-contained Astro component with a small vanilla JS island. Reuse the SVG geometry (viewBox `0 0 960 520`, canal path, cottage, station, town-centre marker, labels, and the three route paths) from `design-reference/Main.dc.html`.

- Initial state: map shows only the base map with the cottage highlighted; beside it a dashed “Where to first?” card.
- Three toggle buttons in a `role="group"`: **Into Stratford**, **Towards Wilmcote**, **From the station**, each with `aria-pressed`.
- Choosing a route: hide other routes, then draw the chosen route as a hand-drawn line (`pathLength="1000"`, animate `stroke-dashoffset` 1000→0 over ~1.6s). Labels/annotations fade in after the line. Re-selecting a route replays the animation.
- A postcard card (white, slight −1.5° tilt, soft shadow, slides in) shows: photo, title, walking time in Caveat, one line of route description, the host tip in Caveat signed “– James & Isobel”, and a “Full directions →” link to the matching section on `/getting-here/` (`#town`, `#wilmcote`, `#train`). Announce changes with `aria-live="polite"`.
- Route data (fill from `DETAILS.md`):
  - Into Stratford – photo `14-canal-narrowboat`, time, towpath description, wet-weather detour tip.
  - Towards Wilmcote – photo `13-garden-gate-to-towpath`, distance/time, tip about Mary Arden’s Farm and the pubs.
  - From the station – photo of **the turning people most often miss** (from `DETAILS.md`; dashed placeholder if not supplied), ~5 min, the host’s tip about that turning. The map circles that turning with a handwritten “the turning people miss!” arrow.
- `prefers-reduced-motion: reduce` → no drawing or slide animation; show final state instantly.
- Without JavaScript: show all three routes on the map and the three postcards stacked below it.
- Keep the map legible on phones (allow horizontal scroll inside its own container below ~600px rather than shrinking text to unreadable sizes).

## Getting Here and Local Guide

Rebuild from `design-reference/GettingHere.dc.html` and `design-reference/LocalGuide.dc.html`. Section ids on Getting Here: `#train`, `#car`, `#town`, `#wilmcote`. Fill the station steps, driving notes, walking times and every Local Guide recommendation from `DETAILS.md`; blanks become bracketed placeholders + TODO comments.

## SEO, sharing and housekeeping

- Canonical URLs on the domain from `DETAILS.md`; `sitemap.xml` (via `@astrojs/sitemap`) and `robots.txt`.
- Open Graph and Twitter card tags per page; OG image = hero photo cropped to 1200×630.
- JSON-LD `VacationRental` (or `LodgingBusiness` if unsuitable) with name, description, images, address locality “Stratford-upon-Avon”, region “Warwickshire”, country “GB”, amenities, and `numberOfRooms`. **Do not** publish a street address or exact coordinates (see `DETAILS.md` → Location privacy). **Do not** add `aggregateRating` markup – the ratings come from Airbnb, not this site.
- Favicon from `DETAILS.md` (or a simple house glyph in canal blue on cream if none).
- Analytics: only if `DETAILS.md` asks for it, and only a cookieless option, so no cookie banner is needed.
- `lang="en-GB"`, UK spelling, typographic apostrophes and quotes (’ “ ”) in all visible copy.

## Quality bar

- Lighthouse ≥ 95 for Performance, Accessibility, Best Practices and SEO on mobile.
- All images have meaningful `alt` text (reuse the alt text from the reference files).
- Text contrast ≥ 4.5:1.
- No placeholder text other than the bracketed TODOs.

When finished, print a list of every remaining `TODO(DETAILS.md …)` with its page, so the host knows what is still missing.
