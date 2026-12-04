import { useEffect, useRef } from 'react';
import { ADSENSE_CLIENT, ADSENSE_SLOT, adsEnabled } from '../lib/ads';

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

function AdSlot() {
  const pushed = useRef(false);

  useEffect(() => {
    // The footer stays mounted across route changes, so this asks AdSense to
    // fill the slot once per page load. Asking twice for the same slot throws.
    if (pushed.current) return;
    pushed.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // An ad blocker or a missing script must never break the page.
    }
  }, []);

  return (
    <ins
      className="adsbygoogle block"
      style={{ display: 'block' }}
      data-ad-client={ADSENSE_CLIENT}
      data-ad-slot={ADSENSE_SLOT}
      data-ad-format="horizontal"
      data-full-width-responsive="true"
    />
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] mt-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-5 py-6 space-y-4">
        {adsEnabled && (
          <div>
            <p className="text-[10px] uppercase tracking-wider text-[#5a5660] mb-1">Advertisement</p>
            <AdSlot />
          </div>
        )}
        <p className="text-xs text-[#5a5660] leading-relaxed text-center">
          CornellClubRank is an independent, student-built ranking of Cornell University clubs.
          It is not affiliated with or endorsed by Cornell University.
        </p>
      </div>
    </footer>
  );
}
