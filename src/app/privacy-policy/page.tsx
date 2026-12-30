import type { Metadata } from 'next';
import { SITE } from '@/lib/site';

export const metadata: Metadata = { title: 'Privacy Policy' };

export default function PrivacyPage() {
  return (
    <div className="container">
      <article className="prose" style={{ marginTop: '1.5rem' }}>
        <h1>Privacy Policy</h1>
        <p><strong>Effective Date:</strong> {SITE.updatedDate}</p>
        <p>{SITE.name} processes all developer inputs (JSON, JWTs, Regex strings, SEO drafts, hashes) strictly locally inside your browser. Nothing entered into our tools is transmitted to or stored on our servers.</p>
        <h2>Google AdSense & Advertising Cookies</h2>
        <p>Third-party vendors, including Google, use cookies to serve ads based on a user’s prior visits to this website or other websites. You may opt out of personalized advertising at <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Google Ads Settings</a> or <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">aboutads.info</a>.</p>
        <h2>Google Consent Mode v2</h2>
        <p>Consent signals (<code>ad_storage</code>, <code>analytics_storage</code>, <code>ad_user_data</code>, <code>ad_personalization</code>) default to <code>denied</code> until you accept cookies via the consent banner.</p>
      </article>
    </div>
  );
}
