import Link from 'next/link';
import { DEV_TOOLS, SITE } from '@/lib/site';
import { AdSlot } from '@/components/AdSlot';

export default function HomePage() {
  return (
    <div className="container">
      <section className="hero">
        <div>
          <div className="hero-kicker">100% Local Processing · Zero API Keys · Instant Copy</div>
          <h1>Developer, API & SEO utilities without the clutter.</h1>
          <p className="hero-lead">
            Format JSON into TypeScript interfaces, inspect JWT expiry locally, debug regexes with live highlights, preview Google SERPs with JSON-LD schema, simulate cron schedules, and verify WCAG contrast.
          </p>
          <div className="hero-actions">
            <Link href="/tools/json-formatter" className="btn btn-primary">Open JSON Suite</Link>
            <Link href="/tools/seo-meta-preview" className="btn btn-secondary">SEO SERP Generator</Link>
          </div>
        </div>
        <div className="hero-visual">
          <img src="/og-image.jpg" alt="Daylight geometric developer workbench blocks in slate and cobalt blue" />
          <div className="hero-visual-bar">
            <span>8 Browser-Native Utilities</span>
            <span style={{ fontFamily: 'var(--font-mono)' }}>0 server calls</span>
          </div>
        </div>
      </section>

      <AdSlot slotKey="top" />

      <section className="section">
        <h2 style={{ marginBottom: '1rem' }}>Developer & Technical SEO Workbench</h2>
        <div className="tool-grid">
          {DEV_TOOLS.map((tool) => (
            <Link key={tool.slug} href={tool.href} className="tool-card">
              <span className="tag">{tool.category}</span>
              <h3>{tool.name}</h3>
              <p>{tool.summary}</p>
              <span className="tool-cta">Launch tool →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="prose">
        <h2>Built for Engineers Who Never Paste Secrets Into Random Servers</h2>
        <p>
          Every utility inside {SITE.name}—from JWT payload decoding to SHA-256 hashing via the native Web Crypto API—runs strictly inside your browser tab. Sensitive bearer tokens, production JSON payloads, and unpublished SEO drafts never touch a backend API.
        </p>
        <ul>
          <li><strong>Clean Copy-Paste Workflow:</strong> One-click copy, syntax diagnostics with instant error hints, and crisp monospace layouts.</li>
          <li><strong>Static CDN Speed:</strong> Pre-rendered HTML pages built with Next.js static export for near-instant load times worldwide.</li>
          <li><strong>Sustainable Monetization:</strong> Free for everyone, supported by clearly labeled Google AdSense display units separated from code editors.</li>
        </ul>
      </section>

      <AdSlot slotKey="inContent" />
    </div>
  );
}
