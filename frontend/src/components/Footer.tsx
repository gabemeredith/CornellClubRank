import { useEffect, useRef } from 'react';

// About, Methodology and Privacy are server-rendered by the worker (see
// worker/src/seo.ts), not React routes, so they are plain <a> links: a full page
// load hands them to the worker instead of the client-side router.
const links = [
  { href: '/about', label: 'About' },
  { href: '/methodology', label: 'Methodology' },
  { href: '/privacy', label: 'Privacy Policy' },
];

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

// Ads are configured in one place, worker/src/ads.ts. The worker writes the
// AdSense script and the footer slot ID into the page head, and this reads them
// back, so the React app never keeps its own copy of the IDs. Under the Vite dev
// server nothing is injected, so local development never shows (or clicks) ads.
function readAdSettings(): { client: string; slot: string } | null {
  if (typeof document === 'undefined') return null;
  const script = document.querySelector<HTMLScriptElement>('script[src*="adsbygoogle.js?client="]');
  const slot = document.querySelector<HTMLMetaElement>('meta[name="adsense-footer-slot"]')?.content;
  const client = script ? new URL(script.src).searchParams.get('client') : null;
  return client && slot ? { client, slot } : null;
}

const adSettings = readAdSettings();

function AdSlot({ client, slot }: { client: string; slot: string }) {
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
      className="adsbygoogle"
      style={{ display: 'block' }}
      data-ad-client={client}
      data-ad-slot={slot}
      data-ad-format="horizontal"
      data-full-width-responsive="true"
    />
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] mt-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-5 py-6 space-y-3">
        {adSettings && (
          <div className="pb-2">
            <p className="text-[10px] uppercase tracking-wider text-[#5a5660] mb-1 text-center">Advertisement</p>
            <AdSlot client={adSettings.client} slot={adSettings.slot} />
          </div>
        )}
        <nav className="flex justify-center gap-4">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs text-[#8a8490] no-underline hover:text-[#c8c4cc] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <p className="text-xs text-[#5a5660] leading-relaxed text-center">
          CornellClubRank is an independent, student-built ranking of Cornell University clubs.
          It is not affiliated with or endorsed by Cornell University.
        </p>
      </div>
    </footer>
  );
}
