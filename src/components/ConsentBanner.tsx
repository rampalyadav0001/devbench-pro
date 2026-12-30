'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

const KEY = 'devbench_consent_v2';

function sendConsent(choice: 'granted' | 'denied') {
  window.dataLayer = window.dataLayer || [];
  function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  }
  gtag('consent', 'update', {
    ad_storage: choice,
    analytics_storage: choice,
    ad_user_data: choice,
    ad_personalization: choice,
  });
}

export function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === 'granted' || saved === 'denied') {
        sendConsent(saved);
        return;
      }
      setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  const choose = (choice: 'granted' | 'denied') => {
    try {
      localStorage.setItem(KEY, choice);
    } catch {
      // ignore
    }
    sendConsent(choice);
    setVisible(false);
  };

  return (
    <div className="consent-banner" role="dialog" aria-label="Cookie consent">
      <p>
        All developer inputs stay local in your browser. Cookies are used only for preferences and, with your consent, Google AdSense ads.{' '}
        <Link href="/privacy-policy" style={{ fontWeight: 600 }}>Privacy Policy</Link>
      </p>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => choose('denied')}>Decline</button>
        <button type="button" className="btn btn-primary btn-sm" onClick={() => choose('granted')}>Accept</button>
      </div>
    </div>
  );
}
