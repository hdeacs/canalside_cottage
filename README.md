# The Canalside Cottage – website

A small static site (three pages) for the cottage, built with [Astro](https://astro.build).
Bookings and messages all go through Airbnb; the site holds no personal data and sets no cookies.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:4321. The page reloads as you edit.

## Fill in the missing details

Anything still blank in `DETAILS.md` shows on the site as a placeholder in [square brackets].

| What | Where to change it |
|---|---|
| Walking times, station directions, local-guide recommendations, rating, prices | `src/data/site.ts` – replace `null` with text in 'quotes' |
| Domain name | `site.config.mjs` |
| Station photos | Save into `photos/` as `station-01-leaving-platform.jpg`, `station-02-key-turning.jpg`, `station-03-entrance.jpg`, `station-missed-turning.jpg`. They replace the dashed boxes automatically. |
| Page wording | `src/pages/index.astro`, `getting-here.astro`, `local-guide.astro` |
| The map | `src/components/RouteMap.astro` |
| Colours and type | `src/styles/global.css` |

To see everything still outstanding:

```bash
npm run build
```

```bash
npm run todos
```

## Deploy (Vercel)

The project is set up for Vercel (`vercel.json`).

1. Put this folder in a GitHub repository.
2. In Vercel: **Add New… → Project**, import the repository. Vercel detects Astro; the build command (`npm run build`) and output folder (`dist`) are read from `vercel.json`. Press **Deploy**.
3. Under **Settings → Domains**, add your domain and follow the DNS instructions. Then put the same address in `site.config.mjs` and push.

Every push to GitHub republishes the site.

## Before launch

- Set the real domain in `site.config.mjs` (canonical links, sitemap and sharing tags all use it).
- Refresh the Airbnb rating and review count in `src/data/site.ts`, or set `rating.show` to `false`.
- Run `npm run todos` and clear the list.
- `design-reference/`, `DETAILS.md` and `PROMPT.md` are not published; only `dist/` is.
