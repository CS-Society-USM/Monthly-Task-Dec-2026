# Yu Heng

Personal developer portfolio by Tee Yu Heng, showcasing projects, education, involvement and contact information. Built with Next.js App Router, React, TypeScript and Tailwind CSS. Static site; no database or credentials required.

## Live Demo

https://yu-heng-portfolio.vercel.app/

## Local development

Use Node.js 22 or newer (Node 24 LTS recommended).

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Validate and preview production

```sh
npm run typecheck
npm test
npm run build
npm start
```

The static build is in `out/`. The local preview server listens at http://127.0.0.1:3000 (use `npm start -- --port 8080` to change the port).

## Deploy to Vercel

Push the extracted source (including the lockfile) to your own GitHub repository; do not commit node_modules, .next or out. Import the repository in Vercel. Configuration is included: build command `npm run build`, output directory `out` (static hosting). Use the project's root directory and Node 24 if selectable.

Set `NEXT_PUBLIC_SITE_URL` to your final HTTPS site URL for canonical links and social sharing; Vercel's production URL variable is used automatically when available. Rebuild after changing it. Without a public URL, metadata uses a local preview base intentionally. No secrets or database configuration needed. Cloudflare Pages can also use the same build command/output directory.

## Update content

- `app/content.ts`: memories, skill labels, education, activities, contacts, project gallery order.
- `app/projects.ts`: project descriptions, links, technology tags and project details.
- `app/page.tsx`: homepage sections and interaction state.
- `app/components/Visuals.tsx`: shared visuals.
- `app/globals.css`: theme, responsive layout and animations.
- `public/projects/`: original optimized WebP assets.
- `public/favicon.svg`, `public/og-image.jpg`: site icon and sharing image.

The approved V2.7 design is retained; this is the source-only 1.0 release, not the prototype HTML. Earlier standalone previews remain separate. Keep images and personal information appropriate for public sharing. The Aftercare project is presented as a prototype and its student record is redacted. External project links may require authentication or change availability independently of this site.

## Licenses and attribution

DM Sans is distributed under the SIL Open Font License; see `public/fonts/LICENSE.txt`. Brand icon license is in `public/brands-LICENSE.md`; third-party marks, photographs and project screenshots retain their respective rights. No open-source grant is implied for personal images.
