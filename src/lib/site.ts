export const SITE = {
  name: 'DevBench Pro',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://devbenchpro.example.com',
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'hello@devbenchpro.example.com',
  adsenseClientId: process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || '',
  showAdPlaceholders: (process.env.NEXT_PUBLIC_SHOW_AD_PLACEHOLDERS ?? 'true') !== 'false',
  slots: {
    top: process.env.NEXT_PUBLIC_ADSENSE_SLOT_TOP || '',
    inContent: process.env.NEXT_PUBLIC_ADSENSE_SLOT_INCONTENT || '',
    footer: process.env.NEXT_PUBLIC_ADSENSE_SLOT_FOOTER || '',
  },
  updatedDate: '2026-12-30',
} as const;

export interface DevToolMeta {
  slug: string;
  href: string;
  name: string;
  shortName: string;
  category: 'Data' | 'Security' | 'SEO' | 'Utility';
  summary: string;
}

export const DEV_TOOLS: DevToolMeta[] = [
  {
    slug: 'json-formatter',
    href: '/tools/json-formatter',
    name: 'JSON Formatter, Validator & TS/CSV Converter',
    shortName: 'JSON Suite',
    category: 'Data',
    summary: 'Beautify, minify, sort keys, inspect depth/size, and convert JSON to TypeScript interfaces or CSV locally.',
  },
  {
    slug: 'jwt-decoder',
    href: '/tools/jwt-decoder',
    name: 'JWT Decoder & Security Inspector',
    shortName: 'JWT Decoder',
    category: 'Security',
    summary: 'Decode JWT header and payload claims safely in-browser with expiry countdowns and algorithm safety checks.',
  },
  {
    slug: 'regex-tester',
    href: '/tools/regex-tester',
    name: 'Regex Tester & Match Highlighter',
    shortName: 'Regex Tester',
    category: 'Data',
    summary: 'Test regular expressions with live highlights, capture groups, replacement previews, and GSTIN/PAN/Email presets.',
  },
  {
    slug: 'seo-meta-preview',
    href: '/tools/seo-meta-preview',
    name: 'SEO Meta Tag, SERP & Schema Generator',
    shortName: 'SEO Meta',
    category: 'SEO',
    summary: 'Preview Google SERP titles/descriptions live and copy clean HTML meta tags plus JSON-LD structured data.',
  },
  {
    slug: 'cron-parser',
    href: '/tools/cron-parser',
    name: 'Cron Expression Parser & Schedule Simulator',
    shortName: 'Cron Parser',
    category: 'Utility',
    summary: 'Translate 5-field cron expressions into plain English and preview the next 10 UTC and local execution times.',
  },
  {
    slug: 'encoding-hash',
    href: '/tools/encoding-hash',
    name: 'Base64, URL & SHA Hash Generator',
    shortName: 'Encode & Hash',
    category: 'Security',
    summary: 'UTF-8 safe Base64 and URL encode/decode alongside Web Crypto SHA-1, SHA-256, SHA-384, and SHA-512 hashes.',
  },
  {
    slug: 'color-contrast',
    href: '/tools/color-contrast',
    name: 'WCAG Color Contrast & Accessibility Checker',
    shortName: 'Contrast Checker',
    category: 'Utility',
    summary: 'Measure exact relative luminance contrast ratios with WCAG AA and AAA pass/fail ratings for normal and large text.',
  },
  {
    slug: 'text-diff',
    href: '/tools/text-diff',
    name: 'Text Diff & Word Density Analyzer',
    shortName: 'Text Diff',
    category: 'SEO',
    summary: 'Compare two text snippets line-by-line and measure word count, reading time, and sentence stats for SEO drafts.',
  },
];
