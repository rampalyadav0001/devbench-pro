'use client';

import { useMemo, useState } from 'react';

export function SeoMetaPreviewClient() {
  const [title, setTitle] = useState('Free Income Tax Calculator FY 2026-27 — Old vs New Regime');
  const [desc, setDesc] = useState('Compare FY 2026-27 Old vs New Tax Regime side-by-side with ₹75,000 standard deduction, Section 87A rebate, marginal relief, and 4% cess. Instant and private.');
  const [url, setUrl] = useState('https://example.com/calculators/income-tax');
  const [ogImage, setOgImage] = useState('https://example.com/og-image.jpg');
  const [schemaType, setSchemaType] = useState<'Article' | 'SoftwareApplication'>('SoftwareApplication');
  const [copied, setCopied] = useState('');

  const htmlOutput = useMemo(
    () => `<title>${title}</title>
<meta name="description" content="${desc}" />
<link rel="canonical" href="${url}" />
<meta property="og:title" content="${title}" />
<meta property="og:description" content="${desc}" />
<meta property="og:url" content="${url}" />
<meta property="og:image" content="${ogImage}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${title}" />
<meta name="twitter:description" content="${desc}" />`,
    [title, desc, url, ogImage]
  );

  const jsonLd = useMemo(
    () =>
      JSON.stringify(
        schemaType === 'Article'
          ? { '@context': 'https://schema.org', '@type': 'Article', headline: title, description: desc, url, image: ogImage }
          : { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: title, description: desc, url, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } },
        null,
        2
      ),
    [schemaType, title, desc, url, ogImage]
  );

  const copy = async (label: string, text: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(''), 1200);
  };

  return (
    <div className="panel">
      <div className="split-grid">
        <div>
          <div className="field">
            <label htmlFor="seo-t">Title Tag ({title.length}/60 chars recommended)</label>
            <input id="seo-t" type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="seo-d">Meta Description ({desc.length}/160 chars recommended)</label>
            <textarea id="seo-d" rows={3} value={desc} onChange={(e) => setDesc(e.target.value)} />
          </div>
          <div className="field"><label htmlFor="seo-u">Canonical URL</label><input id="seo-u" type="url" value={url} onChange={(e) => setUrl(e.target.value)} /></div>
          <div className="field"><label htmlFor="seo-img">OG Image URL</label><input id="seo-img" type="url" value={ogImage} onChange={(e) => setOgImage(e.target.value)} /></div>
          <div className="field">
            <label htmlFor="seo-schema">JSON-LD Schema Type</label>
            <select id="seo-schema" value={schemaType} onChange={(e) => setSchemaType(e.target.value as 'Article' | 'SoftwareApplication')}>
              <option value="SoftwareApplication">SoftwareApplication / Web Tool</option>
              <option value="Article">Article / Blog Guide</option>
            </select>
          </div>
        </div>

        <div>
          <h3>Live Google Search Preview</h3>
          <div className="serp-box" style={{ marginBottom: '1rem' }}>
            <div className="serp-url">{url || 'https://example.com'}</div>
            <div className="serp-title">{title.slice(0, 65)}{title.length > 65 ? '…' : ''}</div>
            <p className="serp-desc">{desc.slice(0, 165)}{desc.length > 165 ? '…' : ''}</p>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => void copy('meta', htmlOutput)}>{copied === 'meta' ? 'Copied HTML!' : 'Copy Meta Tags'}</button>
            <button type="button" className="btn btn-dark btn-sm" onClick={() => void copy('ld', `<script type="application/ld+json">\n${jsonLd}\n</script>`)}>{copied === 'ld' ? 'Copied JSON-LD!' : 'Copy JSON-LD'}</button>
          </div>
          <pre className="code-out" style={{ marginBottom: '0.85rem' }}>{htmlOutput}</pre>
          <pre className="code-out">{jsonLd}</pre>
        </div>
      </div>
    </div>
  );
}

function matchCronField(expr: string, val: number, min: number, max: number): boolean {
  if (expr === '*') return true;
  return expr.split(',').some((part) => {
    if (part.startsWith('*/')) {
      const step = Number(part.slice(2));
      return step > 0 && (val - min) % step === 0;
    }
    if (part.includes('-')) {
      const [lo, hi] = part.split('-').map(Number);
      return val >= lo && val <= hi;
    }
    const num = Number(part);
    return Number.isInteger(num) && num >= min && num <= max && num === val;
  });
}

function computeNextRuns(expr: string, count = 8): { runs: string[]; error: string | null } {
  const parts = expr.trim().split(/\s+/);
  if (parts.length !== 5) return { runs: [], error: 'Standard cron requires exactly 5 space-separated fields: min hour dom month dow.' };
  const [mF, hF, domF, monF, dowF] = parts;
  const runs: string[] = [];
  const d = new Date();
  d.setUTCSeconds(0, 0);
  d.setUTCMinutes(d.getUTCMinutes() + 1);
  let steps = 0;
  while (runs.length < count && steps < 60 * 24 * 60) {
    steps++;
    if (
      matchCronField(mF, d.getUTCMinutes(), 0, 59) &&
      matchCronField(hF, d.getUTCHours(), 0, 23) &&
      matchCronField(domF, d.getUTCDate(), 1, 31) &&
      matchCronField(monF, d.getUTCMonth() + 1, 1, 12) &&
      matchCronField(dowF, d.getUTCDay(), 0, 6)
    ) {
      runs.push(`${d.toISOString().replace('T', ' ').slice(0, 16)} UTC`);
    }
    d.setUTCMinutes(d.getUTCMinutes() + 1);
  }
  return { runs, error: runs.length === 0 ? 'No matching runs found within the next 60 days.' : null };
}

export function CronParserClient() {
  const [expr, setExpr] = useState('0 9 * * 1-5');
  const presets = [
    { label: 'Every 15m', val: '*/15 * * * *' },
    { label: 'Hourly', val: '0 * * * *' },
    { label: 'Weekdays 9am UTC', val: '0 9 * * 1-5' },
    { label: 'Daily Midnight', val: '0 0 * * *' },
    { label: 'Monthly 1st', val: '0 8 1 * *' },
  ];
  const res = useMemo(() => computeNextRuns(expr, 8), [expr]);

  return (
    <div className="panel">
      <div className="toolbar">
        {presets.map((p) => (
          <button key={p.label} type="button" className="btn btn-secondary btn-sm" onClick={() => setExpr(p.val)}>{p.label}</button>
        ))}
      </div>
      <div className="field">
        <label htmlFor="cron-in">5-Field Cron Expression (minute hour day-of-month month day-of-week)</label>
        <input id="cron-in" type="text" value={expr} onChange={(e) => setExpr(e.target.value)} style={{ fontFamily: 'var(--font-mono)', fontSize: '1.08rem' }} />
      </div>
      {res.error ? (
        <div className="status status-err">{res.error}</div>
      ) : (
        <div>
          <h3>Next 8 Scheduled Executions</h3>
          <pre className="code-out">{res.runs.join('\n')}</pre>
        </div>
      )}
    </div>
  );
}

export function EncodingHashClient() {
  const [input, setInput] = useState('DevBench Pro — Local Web Crypto API');
  const [out, setOut] = useState('');
  const [hashes, setHashes] = useState<Record<string, string>>({});

  const b64Encode = () => {
    const bytes = new TextEncoder().encode(input);
    let bin = '';
    bytes.forEach((b) => (bin += String.fromCharCode(b)));
    setOut(btoa(bin));
  };

  const b64Decode = () => {
    try {
      const bin = atob(input.trim());
      const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
      setOut(new TextDecoder().decode(bytes));
    } catch {
      setOut('Invalid Base64 input.');
    }
  };

  const generateHashes = async () => {
    const data = new TextEncoder().encode(input);
    const algos = ['SHA-1', 'SHA-256', 'SHA-384', 'SHA-512'];
    const result: Record<string, string> = {};
    for (const algo of algos) {
      const digest = await crypto.subtle.digest(algo, data);
      result[algo] = Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
    setHashes(result);
  };

  return (
    <div className="panel">
      <div className="toolbar">
        <button type="button" className="btn btn-primary btn-sm" onClick={b64Encode}>Base64 Encode</button>
        <button type="button" className="btn btn-secondary btn-sm" onClick={b64Decode}>Base64 Decode</button>
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => setOut(encodeURIComponent(input))}>URL Encode</button>
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => { try { setOut(decodeURIComponent(input)); } catch { setOut('Invalid URL encoding.'); } }}>URL Decode</button>
        <button type="button" className="btn btn-dark btn-sm" onClick={() => void generateHashes()}>Compute SHA Hashes</button>
      </div>
      <div className="field"><label htmlFor="enc-in">Input Text</label><textarea id="enc-in" className="code-area" style={{ minHeight: 110 }} value={input} onChange={(e) => setInput(e.target.value)} /></div>
      {out && (
        <div className="field"><label>Output</label><pre className="code-out">{out}</pre></div>
      )}
      {Object.keys(hashes).length > 0 && (
        <div style={{ marginTop: '1rem' }}>
          <h3>Cryptographic Digests (Web Crypto API)</h3>
          <pre className="code-out">{Object.entries(hashes).map(([k, v]) => `${k.padEnd(8)}: ${v}`).join('\n')}</pre>
        </div>
      )}
    </div>
  );
}

function luminance(hex: string): number {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const r = parseInt(full.slice(0, 2), 16) / 255;
  const g = parseInt(full.slice(2, 4), 16) / 255;
  const b = parseInt(full.slice(4, 6), 16) / 255;
  const ch = (c: number) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b);
}

export function ColorContrastClient() {
  const [fg, setFg] = useState('#0f172a');
  const [bg, setBg] = useState('#f7f8fa');
  const ratio = useMemo(() => {
    const l1 = luminance(fg);
    const l2 = luminance(bg);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }, [fg, bg]);

  return (
    <div className="panel">
      <div className="split-grid">
        <div>
          <div className="field">
            <label htmlFor="cc-fg">Foreground Text Color</label>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input type="color" value={fg} onChange={(e) => setFg(e.target.value)} aria-label="Foreground picker" style={{ width: 52, height: 38, padding: 2 }} />
              <input id="cc-fg" type="text" value={fg} onChange={(e) => setFg(e.target.value)} style={{ fontFamily: 'var(--font-mono)' }} />
            </div>
          </div>
          <div className="field">
            <label htmlFor="cc-bg">Background Color</label>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input type="color" value={bg} onChange={(e) => setBg(e.target.value)} aria-label="Background picker" style={{ width: 52, height: 38, padding: 2 }} />
              <input id="cc-bg" type="text" value={bg} onChange={(e) => setBg(e.target.value)} style={{ fontFamily: 'var(--font-mono)' }} />
            </div>
          </div>
          <div className="stats-row" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
            <div className="stat"><span>Contrast Ratio</span><strong>{ratio.toFixed(2)}:1</strong></div>
            <div className="stat"><span>WCAG AA Normal (4.5:1)</span><strong style={{ color: ratio >= 4.5 ? 'var(--success)' : 'var(--danger)' }}>{ratio >= 4.5 ? 'PASS' : 'FAIL'}</strong></div>
            <div className="stat"><span>WCAG AAA Normal (7:1)</span><strong style={{ color: ratio >= 7 ? 'var(--success)' : 'var(--danger)' }}>{ratio >= 7 ? 'PASS' : 'FAIL'}</strong></div>
            <div className="stat"><span>WCAG AA Large (3:1)</span><strong style={{ color: ratio >= 3 ? 'var(--success)' : 'var(--danger)' }}>{ratio >= 3 ? 'PASS' : 'FAIL'}</strong></div>
          </div>
        </div>
        <div style={{ background: bg, color: fg, border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: '1.75rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ fontSize: '1.65rem', fontWeight: 800, marginBottom: '0.4rem' }}>Readable UI Headline</div>
          <p style={{ color: fg, margin: 0, fontSize: '0.95rem' }}>
            High contrast improves accessibility, reading comfort, and Core Web Vitals usability scores on both mobile and desktop screens.
          </p>
        </div>
      </div>
    </div>
  );
}
