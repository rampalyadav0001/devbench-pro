import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE } from '@/lib/site';

export const metadata: Metadata = { title: 'About Us' };

export default function AboutPage() {
  return (
    <div className="container">
      <article className="prose" style={{ marginTop: '1.5rem' }}>
        <h1>About {SITE.name}</h1>
        <p>{SITE.name} delivers clean, zero-telemetry developer and technical SEO utilities that execute purely inside the browser. We built this workbench because searching for basic tools like JSON formatting or JWT decoding too often lands engineers on ad-choked pages that upload payloads to mystery servers.</p>
        <ul>
          <li><strong>Local Execution:</strong> Native browser APIs (<code>JSON</code>, <code>RegExp</code>, <code>crypto.subtle</code>) keep tokens and drafts on your machine.</li>
          <li><strong>Transparent Monetization:</strong> Free access sustained by clearly labeled Google AdSense units kept safely away from editors.</li>
        </ul>
        <p>Questions? Visit <Link href="/contact">Contact</Link> or email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
      </article>
    </div>
  );
}
