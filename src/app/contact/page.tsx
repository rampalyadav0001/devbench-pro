import type { Metadata } from 'next';
import { SITE } from '@/lib/site';

export const metadata: Metadata = { title: 'Contact' };

export default function ContactPage() {
  return (
    <div className="container">
      <article className="prose" style={{ marginTop: '1.5rem' }}>
        <h1>Contact {SITE.name}</h1>
        <p>Report a bug, request a new developer utility, or send partnership inquiries directly to our team:</p>
        <p><strong>Email:</strong> <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
        <p>We typically respond within 2 business days.</p>
      </article>
    </div>
  );
}
