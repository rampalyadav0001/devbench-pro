import type { Metadata } from 'next';
import { AdSlot } from '@/components/AdSlot';

export const metadata: Metadata = {
  title: 'Technical SEO & Developer Guides',
  description: 'Original guides on Core Web Vitals, JSON-LD structured data, JWT security best practices, and high-trust web utility engineering.',
};

export default function GuidesPage() {
  return (
    <div className="container">
      <h1 style={{ marginTop: '1.5rem' }}>Technical Guides</h1>
      <p>Actionable engineering notes for faster web utilities, stronger security, and better organic search rankings.</p>

      <article className="prose">
        <h2>1. Core Web Vitals Checklist for Ad-Supported Utility Sites</h2>
        <p>AdSense sites often hurt their own Google rankings by letting display ads shift buttons mid-click (high CLS) or shipping heavy client bundles. Reserve fixed minimum heights (<code>min-height: 90px</code> for horizontal banners, <code>250px</code> for rectangles), preload fonts with <code>display=swap</code>, and use static export CDN hosting so TTFB stays under 50ms globally.</p>

        <h2>2. JWT Security Hygiene for Full-Stack Developers</h2>
        <p>A JWT is encoded, not encrypted. Never place passwords, Aadhaar/PAN numbers, or API secrets inside payload claims. Enforce strict algorithm allow-lists (e.g., <code>RS256</code> or <code>ES256</code>), keep access-token expiry short (5–15 minutes), and always validate <code>iss</code> and <code>aud</code> claims on your backend.</p>

        <h2>3. Structured Data & SEO Meta Best Practices in 2026</h2>
        <p>Give every standalone tool its own clean URL, a single descriptive <code>&lt;h1&gt;</code>, unique <code>&lt;title&gt;</code> and meta description, an XML sitemap submitted to Google Search Console, and matching <code>SoftwareApplication</code> or <code>FAQPage</code> JSON-LD markup.</p>
      </article>

      <AdSlot slotKey="inContent" />
    </div>
  );
}
