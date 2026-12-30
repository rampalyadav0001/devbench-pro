'use client';

import { useEffect, useRef } from 'react';
import { SITE } from '@/lib/site';

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
    dataLayer?: unknown[];
  }
}

export function AdSlot({ slotKey }: { slotKey: 'top' | 'inContent' | 'footer' }) {
  const pushedRef = useRef(false);
  const slotId = SITE.slots[slotKey];
  const isLive = Boolean(SITE.adsenseClientId && slotId);

  useEffect(() => {
    if (!isLive || pushedRef.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushedRef.current = true;
    } catch {
      // ignore duplicate strict-mode pushes
    }
  }, [isLive]);

  if (!isLive && !SITE.showAdPlaceholders) return null;

  return (
    <aside className="ad-slot" aria-label="Advertisement">
      <span className="ad-slot-label">Advertisement</span>
      <div className="ad-slot-box">
        {isLive ? (
          <ins
            className="adsbygoogle"
            style={{ display: 'block', width: '100%' }}
            data-ad-client={SITE.adsenseClientId}
            data-ad-slot={slotId}
            data-ad-format="auto"
            data-full-width-responsive="true"
          />
        ) : (
          <div className="ad-slot-placeholder">
            <strong>AdSense Unit Reserved · {slotKey.toUpperCase()}</strong>
            <span>Set NEXT_PUBLIC_ADSENSE_CLIENT_ID and slot IDs to serve live ads.</span>
          </div>
        )}
      </div>
    </aside>
  );
}
