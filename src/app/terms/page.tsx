import type { Metadata } from 'next';
import { SITE } from '@/lib/site';

export const metadata: Metadata = { title: 'Terms of Service' };

export default function TermsPage() {
  return (
    <div className="container">
      <article className="prose" style={{ marginTop: '1.5rem' }}>
        <h1>Terms of Service</h1>
        <p><strong>Effective Date:</strong> {SITE.updatedDate}</p>
        <p>All utilities on {SITE.name} are provided “as is” for lawful engineering, testing, and educational use without warranties of completeness or fitness for a particular security compliance requirement.</p>
      </article>
    </div>
  );
}
