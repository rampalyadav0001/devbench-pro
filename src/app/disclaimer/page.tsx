import type { Metadata } from 'next';
import { SITE } from '@/lib/site';

export const metadata: Metadata = { title: 'Disclaimer' };

export default function DisclaimerPage() {
  return (
    <div className="container">
      <article className="prose" style={{ marginTop: '1.5rem' }}>
        <h1>Security & Tool Disclaimer</h1>
        <p>{SITE.name} utilities—including the JWT Decoder and Regex Tester—are diagnostic helpers. Always verify cryptographic signatures, sanitize user inputs, and review accessibility compliance with official server-side tools before deploying production software.</p>
      </article>
    </div>
  );
}
