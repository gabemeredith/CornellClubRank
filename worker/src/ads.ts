// Google AdSense settings: the ONE place to turn ads on.
//
// Both values are public (they appear in the page source of every site that
// runs AdSense), so they live in code, not in secrets.
//
// While ADSENSE_PUBLISHER_ID is empty, the site runs exactly as if AdSense did
// not exist: no Google script, no /ads.txt, no ad slot, and the privacy policy
// says nothing about ads. Setting it turns all of that on at once:
//   - the AdSense script goes into the <head> of every page (Google's review
//     crawler looks for it, and it is what loads the ads)
//   - /ads.txt is served, telling ad buyers this site is allowed to sell space
//   - the privacy policy gains its Advertising section
//
// Setting ADSENSE_FOOTER_SLOT as well shows one ad in the footer of the vote and
// rankings pages. Create it in AdSense under Ads > By ad unit > Display ads.

// Your publisher ID from AdSense (Account > Account information), e.g.
// 'pub-1234567890123456'. Paste it with or without the 'ca-' prefix.
export const ADSENSE_PUBLISHER_ID = 'pub-4959702641028058';

// The numeric slot ID of a display ad unit, e.g. '1234567890'. Leave empty to
// skip the footer ad (for example while waiting for AdSense approval).
export const ADSENSE_FOOTER_SLOT = '';

// Google's fixed certification ID for its ad network, the same on every
// AdSense site's ads.txt.
const GOOGLE_CERT_ID = 'f08c47fec0942fa0';

export interface AdsConfig {
  // 'pub-' form, as ads.txt wants it.
  publisherId: string;
  // 'ca-pub-' form, as the script tag and ad slots want it.
  client: string;
  footerSlot: string | null;
}

// Returns null when ads are off. Throws on a malformed ID rather than silently
// shipping a broken tag: a typo here would otherwise just mean "no revenue" with
// nothing to say why.
export function adsConfig(
  publisherId: string = ADSENSE_PUBLISHER_ID,
  footerSlot: string = ADSENSE_FOOTER_SLOT
): AdsConfig | null {
  const raw = publisherId.trim().replace(/^ca-/, '');
  if (!raw) return null;
  if (!/^pub-\d{16}$/.test(raw)) {
    throw new Error(`ADSENSE_PUBLISHER_ID should look like pub-1234567890123456, got "${publisherId}"`);
  }
  const slot = footerSlot.trim();
  if (slot && !/^\d+$/.test(slot)) {
    throw new Error(`ADSENSE_FOOTER_SLOT should be digits only, got "${footerSlot}"`);
  }
  return { publisherId: raw, client: `ca-${raw}`, footerSlot: slot || null };
}

// Goes in <head>. The footer slot ID rides along in a meta tag so the React app
// can read it from the page instead of keeping a second copy of these settings.
export function adsHeadTags(ads: AdsConfig | null): string {
  if (!ads) return '';
  const tags = [
    `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ads.client}" crossorigin="anonymous"></script>`,
  ];
  if (ads.footerSlot) tags.push(`<meta name="adsense-footer-slot" content="${ads.footerSlot}">`);
  return tags.join('\n');
}

export function adsTxt(ads: AdsConfig): string {
  return `google.com, ${ads.publisherId}, DIRECT, ${GOOGLE_CERT_ID}\n`;
}
