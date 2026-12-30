# Architecture — DevBench Pro

## Tech Stack Choice
- **Next.js App Router (`output: 'export'`):** Delivers statically pre-rendered HTML for all 8 tool pages plus automatic `robots.txt` and `sitemap.xml` generation via `src/app/robots.ts` and `src/app/sitemap.ts`.
- **TypeScript + Native Web APIs:** Zero heavy third-party crypto or regex libraries—uses `crypto.subtle`, `TextEncoder`, `RegExp`, and `JSON` natively for instant load speed and total client-side privacy.
- **Vanilla CSS (`src/styles/global.css`):** Clean daylight engineering design system with `Inter` + `JetBrains Mono` loaded via `next/font/google` (zero layout shift).

## Adding a New Tool (3 Steps)
1. Add metadata entry to `DEV_TOOLS` inside `src/lib/site.ts`.
2. Add your interactive `'use client'` component under `src/components/`.
3. Wire its `slug` into `TOOL_GUIDES` and `renderToolClient()` inside `src/app/tools/[slug]/page.tsx`.
Run `npm run build` — static HTML and `sitemap.xml` update automatically!
