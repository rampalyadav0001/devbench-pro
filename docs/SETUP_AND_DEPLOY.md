# Setup & Deployment Guide — DevBench Pro

## 1. Local Setup
Requirements: **Node.js 20+** and **npm**.
```bash
git clone https://github.com/rampalyadav0001/devbench-pro.git
cd devbench-pro
npm install
cp .env.example .env.local
npm run dev
```
Open `http://localhost:3000`.

## 2. Environment Variables
| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL (`https://devbenchpro.com`) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public contact email on About/Contact pages |
| `NEXT_PUBLIC_ADSENSE_CLIENT_ID` | AdSense Publisher ID (`ca-pub-...`) |
| `NEXT_PUBLIC_ADSENSE_SLOT_TOP` | Horizontal banner slot on homepage |
| `NEXT_PUBLIC_ADSENSE_SLOT_INCONTENT` | Banner slot below tool panels |
| `NEXT_PUBLIC_SHOW_AD_PLACEHOLDERS` | Set to `false` prior to AdSense submission |

## 3. Deploy Free (Static Export `out/`)
### Cloudflare Pages
- Build command: `npm run build`
- Build output directory: `out`
- Add environment variables and connect your custom domain.

### Vercel
- Vercel automatically detects Next.js and respects `output: 'export'` in `next.config.ts`.
- Add environment variables, deploy, and attach your custom domain.

## 4. Verify SEO Routes
Confirm after deployment:
- `https://yourdomain.com/robots.txt`
- `https://yourdomain.com/sitemap.xml`
- `https://yourdomain.com/ads.txt`
Submit `/sitemap.xml` in Google Search Console.
