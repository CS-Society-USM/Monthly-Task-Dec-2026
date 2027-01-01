# Ethan Lim Jerico: portfolio

**Live site:** https://ethan-lim-portfolio.pages.dev  
**Backup:** https://sleepy606.github.io/Monthly-Task-Dec-2026/

My personal developer portfolio, built for the CS Society USM Technical Department monthly task.

## Features

- Hero, about, projects and contact sections
- Dark and light mode, remembered with `localStorage`
- Responsive layout with a mobile menu
- Images resized and converted to WebP at build time
- Custom 404 page

## Tech stack

Astro, CSS and a little TypeScript. Hosted on Cloudflare Pages.

## Run it locally

Needs Node.js 22.23.4 or newer.

```sh
npm install
npm run dev
```

Then open http://localhost:4321.

`npm run build` creates the finished site in `dist/`.

## Where things are

| Path | What it holds |
| :-- | :-- |
| `src/data/site.ts` | All text, skills, projects and links |
| `src/components/` | One file per section of the page |
| `src/layouts/BaseLayout.astro` | The HTML shell shared by every page |
| `src/styles/global.css` | Colours for both themes and shared styles |
| `src/pages/` | The home page and the 404 page |

## Deploy to Cloudflare Pages

Connect the repository, pick the **Astro** preset, and use `npm run build` with the output folder `dist`.
