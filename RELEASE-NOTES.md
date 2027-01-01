# Release 1.0 — Scattered Memories

Based on the approved V2.7 prototype and engineering audit. No redesign and no public deployment.

## Release changes

- Static export: `npm start` now serves the generated `out/` directory locally.
- Retained Next.js 15.5.31; pinned PostCSS 8.5.35 across the dependency tree via npm override.
- Keyboard-focus carousel pause/resume, visible focus on manually selected slides, hidden mobile slots removed from the tab order; touch swipe and reduced motion retained.
- Main landmark, mobile menu Escape and ARIA relationships, browser chrome contrast, theme initialized before first paint.
- Extracted content and shared visuals; removed unused legacy CSS selectors and unused font dependency. Added verified Astro skill.
- Favicon, homepage Open Graph image, metadata and static hosting configuration. All 18 original WebP assets preserved byte-for-byte; no new credentials or student records.

## Local verification

- Node 24 / npm 11: fresh npm ci, typecheck, content validation, Next production build and static start passed.
- npm audit reported zero known vulnerabilities at the time of the check.
- Chromium desktop 1440×900, tablet 768×900 and mobile 390×844: final Hero bounding boxes matched V2.7, no horizontal overflow or failed images; tested themes, navigation, preview dialog, All Projects, and touch swipe.
- Automated axe scan on those views reported no violations in the selected WCAG A/AA and best-practice rule set. This is not a full accessibility certification.
- Normal-motion entrance (8 images), keyboard carousel focus pause (>6s) and subsequent automatic resume tested; reduced-motion default pause tested.
- Existing external projects and their demos remain unchanged. Anonymous remote demo/repo availability, final production domain/social-card rendering, and physical-device/cross-browser testing remain outside this local release verification. Set NEXT_PUBLIC_SITE_URL on the host for final canonical/social URLs.

V2.7 and its offline HTML preview remain separate. This archive intentionally contains only source, assets, dependency lockfile and configuration.
