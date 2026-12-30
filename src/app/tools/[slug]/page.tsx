import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DEV_TOOLS, SITE } from '@/lib/site';
import { AdSlot } from '@/components/AdSlot';
import { JsonFormatterClient, JwtDecoderClient, RegexTesterClient, TextDiffClient } from '@/components/DataToolsClient';
import { ColorContrastClient, CronParserClient, EncodingHashClient, SeoMetaPreviewClient } from '@/components/SeoUtilToolsClient';

const TOOL_GUIDES: Record<string, { tips: string[]; faqQ: string; faqA: string }> = {
  'json-formatter': {
    tips: [
      'Use Sort Keys before diffing two API responses in Git so key order changes do not create noise.',
      'Convert sample API payloads directly into TypeScript interfaces to bootstrap strongly typed frontends faster.',
      'Export nested analytics arrays directly to RFC-4180 compliant CSV for Excel or Google Sheets.',
    ],
    faqQ: 'Does my JSON payload get sent to any backend server?',
    faqA: 'No. Formatting, key sorting, TypeScript interface generation, and CSV conversion all execute purely in your browser tab.',
  },
  'jwt-decoder': {
    tips: [
      'Never paste live production secrets into untrusted websites—DevBench Pro decodes Base64URL segments locally with zero network requests.',
      'Always check the alg header field. Systems must reject alg: none and pin expected signing algorithms server-side.',
    ],
    faqQ: 'Does decoding a JWT verify its cryptographic signature?',
    faqA: 'No. Decoding inspects the readable Header and Payload segments only. Always verify signatures on your backend server using your public key or HMAC secret.',
  },
  'regex-tester': {
    tips: [
      'Use the built-in India GSTIN, PAN, Email, IPv4, and ISO Date presets to avoid subtle escaping typos.',
      'Toggle the g (global) flag to highlight every occurrence across logs or CSV lines.',
    ],
    faqQ: 'Which regex engine does this tester run?',
    faqA: 'It runs your browser’s native ECMAScript RegExp engine, making results 100% consistent with JavaScript, TypeScript, and Node.js apps.',
  },
  'seo-meta-preview': {
    tips: [
      'Keep title tags around 50–60 characters so Google Desktop and Mobile SERPs avoid awkward truncation.',
      'Pair clean Open Graph tags with a 1200×630 or 16:9 image to maximize social sharing CTR.',
    ],
    faqQ: 'Do JSON-LD schemas help SEO and AdSense approval?',
    faqA: 'Valid structured data helps search engines understand page type, software tools, and articles, improving rich-result eligibility and organic CTR.',
  },
  'cron-parser': {
    tips: [
      'Standard Unix/Linux cron uses 5 fields: minute, hour, day-of-month, month, and day-of-week (0=Sun).',
      'Test schedules in UTC first to avoid Daylight Saving Time skips or duplicate job executions.',
    ],
    faqQ: 'How are step values like */15 evaluated?',
    faqA: '*/15 in the minute field triggers at :00, :15, :30, and :45 of every hour.',
  },
  'encoding-hash': {
    tips: [
      'Standard btoa() breaks on Unicode emojis or Hindi/accented characters—this tool safely UTF-8 encodes bytes first.',
      'Prefer SHA-256 or SHA-512 over SHA-1 for checksum verification and modern security workflows.',
    ],
    faqQ: 'Are SHA hashes generated with a real cryptographic library?',
    faqA: 'Yes. All digests use your browser’s hardware-accelerated Web Crypto API (crypto.subtle.digest).',
  },
  'color-contrast': {
    tips: [
      'WCAG 2.2 AA requires at least 4.5:1 contrast for normal body text and 3:1 for large headings (18pt+ or 14pt bold).',
      'Good contrast improves mobile readability outdoors and helps lower bounce rates.',
    ],
    faqQ: 'How is contrast ratio calculated?',
    faqA: 'It uses the official W3C relative luminance formula: (L1 + 0.05) / (L2 + 0.05).',
  },
  'text-diff': {
    tips: [
      'Review edited landing-page copy and policy updates line-by-line before pushing to production.',
      'Track word count and reading time to ensure guides meet substantial depth before applying for Google AdSense.',
    ],
    faqQ: 'Are unpublished drafts saved anywhere?',
    faqA: 'No. Drafts remain strictly inside client-side React state and vanish on page reload.',
  },
};

export function generateStaticParams() {
  return DEV_TOOLS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const tool = DEV_TOOLS.find((t) => t.slug === slug);
  if (!tool) return {};
  return {
    title: tool.name,
    description: tool.summary,
    alternates: { canonical: `${SITE.url}${tool.href}` },
  };
}

function renderToolClient(slug: string) {
  switch (slug) {
    case 'json-formatter': return <JsonFormatterClient />;
    case 'jwt-decoder': return <JwtDecoderClient />;
    case 'regex-tester': return <RegexTesterClient />;
    case 'seo-meta-preview': return <SeoMetaPreviewClient />;
    case 'cron-parser': return <CronParserClient />;
    case 'encoding-hash': return <EncodingHashClient />;
    case 'color-contrast': return <ColorContrastClient />;
    case 'text-diff': return <TextDiffClient />;
    default: return null;
  }
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = DEV_TOOLS.find((t) => t.slug === slug);
  if (!tool) notFound();
  const guide = TOOL_GUIDES[slug];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: tool.name,
    description: tool.summary,
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Any',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };

  return (
    <div className="container">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> <span>/</span> <span>{tool.name}</span>
      </nav>
      <h1>{tool.name}</h1>
      <p style={{ maxWidth: '68ch', fontSize: '1.02rem' }}>{tool.summary}</p>

      {renderToolClient(slug)}

      <AdSlot slotKey="inContent" />

      {guide && (
        <article className="prose">
          <h2>Engineering Notes & Tips</h2>
          <ul>{guide.tips.map((tip) => <li key={tip}>{tip}</li>)}</ul>
          <h2>Quick FAQ</h2>
          <h3>{guide.faqQ}</h3>
          <p>{guide.faqA}</p>
        </article>
      )}
    </div>
  );
}
