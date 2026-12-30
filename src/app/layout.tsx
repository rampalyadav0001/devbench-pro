import type { Metadata } from 'next';
import Link from 'next/link';
import Script from 'next/script';
import { Inter, JetBrains_Mono } from 'next/font/google';
import '@/styles/global.css';
import { DEV_TOOLS, SITE } from '@/lib/site';
import { ConsentBanner } from '@/components/ConsentBanner';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Free Developer, API & SEO Utilities`,
    template: `%s | ${SITE.name}`,
  },
  description:
    'Fast, private, browser-based developer and SEO utilities: JSON formatter & TS converter, JWT decoder, Regex tester, SERP & JSON-LD generator, Cron parser, SHA-256 hasher, WCAG contrast checker, and text diff.',
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    images: [{ url: '/og-image.jpg', width: 1280, height: 720 }],
  },
  twitter: { card: 'summary_large_image' },
  icons: { icon: '/favicon.svg' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('consent','default',{ad_storage:'denied',analytics_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',wait_for_update:500});`,
          }}
        />
        {SITE.adsenseClientId && (
          <Script
            async
            strategy="afterInteractive"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${SITE.adsenseClientId}`}
            crossOrigin="anonymous"
          />
        )}
      </head>
      <body>
        <header className="site-header">
          <div className="container header-inner">
            <Link href="/" className="brand">
              <svg width="30" height="30" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                <rect width="36" height="36" rx="9" fill="#0F172A" />
                <path d="M13 12L7.5 18L13 24" stroke="#60A5FA" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M23 12L28.5 18L23 24" stroke="#60A5FA" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M20 10L16 26" stroke="#F8FAFC" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
              <span>{SITE.name}</span>
            </Link>
            <nav className="nav" aria-label="Primary">
              <Link href="/tools/json-formatter">JSON</Link>
              <Link href="/tools/jwt-decoder">JWT</Link>
              <Link href="/tools/regex-tester">Regex</Link>
              <Link href="/tools/seo-meta-preview">SEO Meta</Link>
              <Link href="/tools/cron-parser">Cron</Link>
              <Link href="/guides">Guides</Link>
            </nav>
          </div>
        </header>

        <main>{children}</main>

        <footer className="site-footer">
          <div className="container">
            <div className="footer-grid">
              <div>
                <strong style={{ fontSize: '1.02rem' }}>{SITE.name}</strong>
                <p style={{ fontSize: '0.86rem', marginTop: '0.45rem', maxWidth: '34ch' }}>
                  Zero-telemetry browser utilities built for engineers, technical SEOs, and product builders.
                </p>
              </div>
              <div>
                <h4>Data & Security</h4>
                <ul>
                  {DEV_TOOLS.slice(0, 4).map((t) => (
                    <li key={t.slug}><Link href={t.href}>{t.shortName}</Link></li>
                  ))}
                </ul>
              </div>
              <div>
                <h4>SEO & Utilities</h4>
                <ul>
                  {DEV_TOOLS.slice(4).map((t) => (
                    <li key={t.slug}><Link href={t.href}>{t.shortName}</Link></li>
                  ))}
                </ul>
              </div>
              <div>
                <h4>Trust & Legal</h4>
                <ul>
                  <li><Link href="/guides">Technical Guides</Link></li>
                  <li><Link href="/about">About</Link></li>
                  <li><Link href="/contact">Contact</Link></li>
                  <li><Link href="/privacy-policy">Privacy Policy</Link></li>
                  <li><Link href="/terms">Terms</Link></li>
                  <li><Link href="/disclaimer">Disclaimer</Link></li>
                </ul>
              </div>
            </div>
            <div className="footer-bottom">
              <span>© 2026 {SITE.name}. Every payload stays locally in your browser.</span>
              <span>Updated {SITE.updatedDate}</span>
            </div>
          </div>
        </footer>

        <ConsentBanner />
      </body>
    </html>
  );
}
