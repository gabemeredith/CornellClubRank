// Google AdSense settings. Both values are public (they appear in the page
// source of every site that runs AdSense), so they live in code, not secrets.
//
// Until AdSense approves the site, leave them empty: the footer then shows no
// ad slot at all. Once approved:
//   1. Set ADSENSE_CLIENT to your publisher ID, e.g. 'ca-pub-1234567890123456'.
//   2. Create a display ad unit in AdSense and set ADSENSE_SLOT to its slot ID.
//   3. Add the AdSense <script> tag to frontend/index.html and create
//      frontend/public/ads.txt (see COMMANDS.md, "Ads").
export const ADSENSE_CLIENT = '';
export const ADSENSE_SLOT = '';

export const adsEnabled = ADSENSE_CLIENT !== '' && ADSENSE_SLOT !== '';
