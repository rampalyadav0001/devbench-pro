'use client';

import { useMemo, useState } from 'react';

function sortKeysDeep(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(sortKeysDeep);
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    Object.keys(value as Record<string, unknown>)
      .sort()
      .forEach((k) => {
        out[k] = sortKeysDeep((value as Record<string, unknown>)[k]);
      });
    return out;
  }
  return value;
}

function jsonToTs(value: unknown, rootName = 'RootObject'): string {
  const infer = (v: unknown, indent = 2): string => {
    if (v === null) return 'null';
    if (Array.isArray(v)) {
      if (v.length === 0) return 'unknown[]';
      return `${infer(v[0], indent)}[]`;
    }
    if (typeof v === 'object') {
      const entries = Object.entries(v as Record<string, unknown>);
      if (entries.length === 0) return 'Record<string, unknown>';
      const pad = ' '.repeat(indent);
      const close = ' '.repeat(indent - 2);
      const body = entries
        .map(([k, val]) => `${pad}${/^[a-zA-Z_$][\w$]*$/.test(k) ? k : JSON.stringify(k)}: ${infer(val, indent + 2)};`)
        .join('\n');
      return `{\n${body}\n${close}}`;
    }
    return typeof v;
  };
  return `export interface ${rootName} ${infer(value, 2)}\n`;
}

function jsonToCsv(value: unknown): string {
  const rows = Array.isArray(value) ? value : [value];
  const objs = rows.filter((r): r is Record<string, unknown> => Boolean(r && typeof r === 'object' && !Array.isArray(r)));
  if (objs.length === 0) return 'Provide a JSON array of objects to export CSV.';
  const headers = Array.from(new Set(objs.flatMap((o) => Object.keys(o))));
  const esc = (v: unknown) => {
    const s = v === null || v === undefined ? '' : typeof v === 'object' ? JSON.stringify(v) : String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [headers.join(','), ...objs.map((o) => headers.map((h) => esc(o[h])).join(','))].join('\n');
}

export function JsonFormatterClient() {
  const [input, setInput] = useState(
    '[\n  { "id": 101, "name": "Priya", "plan": "pro", "active": true },\n  { "id": 102, "name": "Arjun", "plan": "free", "active": false }\n]'
  );
  const [output, setOutput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const stats = useMemo(() => {
    const bytes = new Blob([input]).size;
    try {
      const parsed = JSON.parse(input);
      const countKeys = (v: unknown): number => {
        if (!v || typeof v !== 'object') return 0;
        if (Array.isArray(v)) return v.reduce((a: number, item) => a + countKeys(item), 0);
        return Object.keys(v).length + Object.values(v).reduce((a: number, val) => a + countKeys(val), 0);
      };
      return { valid: true, bytes, keys: countKeys(parsed), topType: Array.isArray(parsed) ? `Array(${parsed.length})` : typeof parsed };
    } catch {
      return { valid: false, bytes, keys: 0, topType: 'Invalid' };
    }
  }, [input]);

  const run = (mode: 'format' | 'minify' | 'sort' | 'ts' | 'csv') => {
    try {
      const parsed = JSON.parse(input);
      setError(null);
      if (mode === 'format') setOutput(JSON.stringify(parsed, null, 2));
      else if (mode === 'minify') setOutput(JSON.stringify(parsed));
      else if (mode === 'sort') setOutput(JSON.stringify(sortKeysDeep(parsed), null, 2));
      else if (mode === 'ts') setOutput(jsonToTs(Array.isArray(parsed) ? parsed[0] ?? {} : parsed));
      else setOutput(jsonToCsv(parsed));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Invalid JSON');
    }
  };

  const copyOut = async () => {
    await navigator.clipboard.writeText(output || input);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="panel">
      <div className="toolbar">
        <button type="button" className="btn btn-primary btn-sm" onClick={() => run('format')}>Format (2 spaces)</button>
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => run('minify')}>Minify</button>
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => run('sort')}>Sort Keys</button>
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => run('ts')}>→ TypeScript</button>
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => run('csv')}>→ CSV</button>
        <button type="button" className="btn btn-dark btn-sm" onClick={() => void copyOut()}>{copied ? 'Copied!' : 'Copy Output'}</button>
      </div>

      <div className="stats-row">
        <div className="stat"><span>Status</span><strong style={{ color: stats.valid ? 'var(--success)' : 'var(--danger)' }}>{stats.valid ? 'Valid JSON' : 'Syntax Error'}</strong></div>
        <div className="stat"><span>Top-Level Type</span><strong>{stats.topType}</strong></div>
        <div className="stat"><span>Total Keys</span><strong>{stats.keys}</strong></div>
        <div className="stat"><span>Payload Size</span><strong>{stats.bytes} B</strong></div>
      </div>

      {error && <div className="status status-err">Parse error: {error}</div>}

      <div className="split-grid">
        <div className="field">
          <label htmlFor="json-in">Input JSON</label>
          <textarea id="json-in" className="code-area" value={input} onChange={(e) => setInput(e.target.value)} spellCheck={false} />
        </div>
        <div className="field">
          <label htmlFor="json-out">Output</label>
          <textarea id="json-out" className="code-area" readOnly value={output} placeholder="Click Format, Minify, Sort Keys, → TypeScript, or → CSV" spellCheck={false} />
        </div>
      </div>
    </div>
  );
}

function decodeBase64Url(segment: string): string {
  const b64 = segment.replace(/-/g, '+').replace(/_/g, '/');
  const padded = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
  const bin = atob(padded);
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export function JwtDecoderClient() {
  const sample = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c3JfNDI5MSIsIm5hbWUiOiJQcmF2ZWVuIEt1bWFyIiwicm9sZSI6ImFkbWluIiwiaWF0IjoxNzY3MDAwMDAwLCJleHAiOjE4OTM0NTYwMDB9.example_signature_not_verified';
  const [token, setToken] = useState(sample);

  const decoded = useMemo(() => {
    const parts = token.trim().split('.');
    if (parts.length !== 3) return { error: 'A standard JWT must contain 3 dot-separated parts (header.payload.signature).' };
    try {
      const header = JSON.parse(decodeBase64Url(parts[0])) as Record<string, unknown>;
      const payload = JSON.parse(decodeBase64Url(parts[1])) as Record<string, unknown>;
      const exp = typeof payload.exp === 'number' ? payload.exp * 1000 : null;
      const iat = typeof payload.iat === 'number' ? payload.iat * 1000 : null;
      const isExpired = exp !== null && exp < Date.now();
      const insecureAlg = String(header.alg || '').toLowerCase() === 'none';
      return { header, payload, exp, iat, isExpired, insecureAlg, signature: parts[2] };
    } catch {
      return { error: 'Unable to Base64URL-decode this token. Check for missing characters or line breaks.' };
    }
  }, [token]);

  return (
    <div className="panel">
      <div className="field">
        <label htmlFor="jwt-in">Paste JWT Token (Decoded 100% locally — never sent to any server)</label>
        <textarea id="jwt-in" className="code-area" style={{ minHeight: 110 }} value={token} onChange={(e) => setToken(e.target.value)} spellCheck={false} />
      </div>

      {'error' in decoded ? (
        <div className="status status-err">{decoded.error}</div>
      ) : (
        <>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.9rem' }}>
            <span className={`tag ${decoded.insecureAlg ? 'tag-err' : 'tag-ok'}`}>
              ALG: {String(decoded.header.alg || 'missing')}
            </span>
            {decoded.exp && (
              <span className={`tag ${decoded.isExpired ? 'tag-err' : 'tag-ok'}`}>
                {decoded.isExpired ? 'Expired' : 'Active'} · exp {new Date(decoded.exp).toISOString()}
              </span>
            )}
            {decoded.iat && <span className="tag">iat {new Date(decoded.iat).toISOString()}</span>}
          </div>
          {decoded.insecureAlg && (
            <div className="status status-err">Security warning: <code>alg: none</code> allows forged tokens. Never accept unsigned JWTs in production.</div>
          )}
          <div className="split-grid">
            <div>
              <h3>Header</h3>
              <pre className="code-out">{JSON.stringify(decoded.header, null, 2)}</pre>
            </div>
            <div>
              <h3>Payload Claims</h3>
              <pre className="code-out">{JSON.stringify(decoded.payload, null, 2)}</pre>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

const REGEX_PRESETS = [
  { label: 'Email', pattern: '[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}', flags: 'g' },
  { label: 'India GSTIN', pattern: '\\b[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}\\b', flags: 'g' },
  { label: 'India PAN', pattern: '\\b[A-Z]{5}[0-9]{4}[A-Z]{1}\\b', flags: 'g' },
  { label: 'IPv4 Address', pattern: '\\b(?:\\d{1,3}\\.){3}\\d{1,3}\\b', flags: 'g' },
  { label: 'ISO Date', pattern: '\\b\\d{4}-\\d{2}-\\d{2}\\b', flags: 'g' },
];

export function RegexTesterClient() {
  const [pattern, setPattern] = useState('[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}');
  const [flags, setFlags] = useState('g');
  const [text, setText] = useState('Contact billing@devbench.dev or support@acme.in. Sample GSTIN: 27AAPFU0939F1ZV, PAN: ABCDE1234F, Date: 2026-12-30.');
  const [replaceWith, setReplaceWith] = useState('[REDACTED]');

  const result = useMemo(() => {
    try {
      const safeFlags = flags.includes('g') ? flags : `${flags}g`;
      const rx = new RegExp(pattern, safeFlags);
      const matches = Array.from(text.matchAll(rx));
      const segments: Array<{ txt: string; hit: boolean }> = [];
      let cursor = 0;
      for (const m of matches) {
        const idx = m.index ?? 0;
        if (idx > cursor) segments.push({ txt: text.slice(cursor, idx), hit: false });
        if (m[0].length > 0) segments.push({ txt: m[0], hit: true });
        cursor = idx + m[0].length;
        if (m[0].length === 0) break;
      }
      if (cursor < text.length) segments.push({ txt: text.slice(cursor), hit: false });
      return { error: null, matches, segments, replaced: text.replace(rx, replaceWith) };
    } catch (e) {
      return { error: e instanceof Error ? e.message : 'Invalid regex', matches: [], segments: [], replaced: '' };
    }
  }, [pattern, flags, text, replaceWith]);

  return (
    <div className="panel">
      <div className="toolbar">
        {REGEX_PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => { setPattern(p.pattern); setFlags(p.flags); }}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="split-grid" style={{ gridTemplateColumns: '3fr 1fr' }}>
        <div className="field"><label htmlFor="rx-pat">Regular Expression</label><input id="rx-pat" type="text" value={pattern} onChange={(e) => setPattern(e.target.value)} style={{ fontFamily: 'var(--font-mono)' }} /></div>
        <div className="field"><label htmlFor="rx-flg">Flags</label><input id="rx-flg" type="text" value={flags} onChange={(e) => setFlags(e.target.value)} style={{ fontFamily: 'var(--font-mono)' }} /></div>
      </div>

      {result.error && <div className="status status-err">{result.error}</div>}

      <div className="field">
        <label htmlFor="rx-txt">Test String ({result.matches.length} match(es))</label>
        <textarea id="rx-txt" className="code-area" style={{ minHeight: 120 }} value={text} onChange={(e) => setText(e.target.value)} />
      </div>

      <div className="panel" style={{ background: 'var(--code-bg)', margin: '0.75rem 0', padding: '0.9rem 1rem', fontFamily: 'var(--font-mono)', fontSize: '0.86rem', whiteSpace: 'pre-wrap' }}>
        {result.segments.map((s, i) => (s.hit ? <mark key={i} className="rx-hit">{s.txt}</mark> : <span key={i}>{s.txt}</span>))}
      </div>

      <div className="field">
        <label htmlFor="rx-rep">Replace With</label>
        <input id="rx-rep" type="text" value={replaceWith} onChange={(e) => setReplaceWith(e.target.value)} />
      </div>
      <pre className="code-out">{result.replaced}</pre>
    </div>
  );
}

export function TextDiffClient() {
  const [left, setLeft] = useState('Google AdSense rewards original utility content.\nFast mobile pages convert better.\nInclude Privacy Policy and ads.txt.');
  const [right, setRight] = useState('Google AdSense rewards original, high-value utility content.\nFast mobile pages convert better.\nInclude Privacy Policy, Consent Mode v2, and ads.txt.\nSubmit XML sitemap to Search Console.');

  const diff = useMemo(() => {
    const a = left.split('\n');
    const b = right.split('\n');
    const maxLen = Math.max(a.length, b.length);
    const out: Array<{ type: 'same' | 'add' | 'rem'; text: string }> = [];
    for (let i = 0; i < maxLen; i++) {
      if (a[i] === b[i]) out.push({ type: 'same', text: `  ${a[i] ?? ''}` });
      else {
        if (a[i] !== undefined) out.push({ type: 'rem', text: `− ${a[i]}` });
        if (b[i] !== undefined) out.push({ type: 'add', text: `+ ${b[i]}` });
      }
    }
    const words = right.trim() ? right.trim().split(/\s+/).length : 0;
    return { out, words, chars: right.length, readMin: Math.max(1, Math.ceil(words / 220)) };
  }, [left, right]);

  return (
    <div className="panel">
      <div className="stats-row">
        <div className="stat"><span>Revised Words</span><strong>{diff.words}</strong></div>
        <div className="stat"><span>Characters</span><strong>{diff.chars}</strong></div>
        <div className="stat"><span>Est. Reading Time</span><strong>{diff.readMin} min</strong></div>
        <div className="stat"><span>Lines Changed</span><strong>{diff.out.filter((d) => d.type !== 'same').length}</strong></div>
      </div>
      <div className="split-grid">
        <div className="field"><label htmlFor="diff-l">Original Text</label><textarea id="diff-l" className="code-area" style={{ minHeight: 160 }} value={left} onChange={(e) => setLeft(e.target.value)} /></div>
        <div className="field"><label htmlFor="diff-r">Revised Text</label><textarea id="diff-r" className="code-area" style={{ minHeight: 160 }} value={right} onChange={(e) => setRight(e.target.value)} /></div>
      </div>
      <div style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', overflow: 'hidden', marginTop: '0.5rem' }}>
        {diff.out.map((line, i) => (
          <div key={i} className={`diff-line ${line.type === 'add' ? 'diff-add' : line.type === 'rem' ? 'diff-rem' : 'diff-same'}`}>{line.text}</div>
        ))}
      </div>
    </div>
  );
}
