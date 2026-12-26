ZhenzHub — implementation pass

What changed
- Unified the visible theme around Aurora violet / indigo / blue / cyan tokens while retaining the existing light and dark theme system.
- Refined cards, controls, focus states, responsive spacing and mobile tool layouts.
- Fixed the floating navigation indicator layout for the actual three navigation destinations.
- Added focus trapping, Escape handling and focus restoration to Quick Settings.
- Applied the saved reduced-motion preference before the application scripts initialize and expanded reduced-motion CSS coverage.
- Updated the Service Worker cache version. Navigation requests now prefer the network and fall back to the cached app shell offline; static assets use stale-while-revalidate.
- Tightened Magic Link URL validation by rejecting embedded credentials and non-standard ports in addition to the existing HTTPS hostname allowlist.

Preserved
- Vanilla HTML / CSS / JavaScript architecture.
- Existing HD Foto Canvas workflow, local image processing and download behavior.
- AM Premium Netlify Function integration and existing allowlisted hosts.
- Local favorites, activity, download history, notifications, PWA manifest and support links.

Validation performed
- `node --check app.js`
- `node --check sw.js`
- `node --check netlify/functions/am-prem.js`
- HTML parser smoke check

Not verified in this environment
- Live browser rendering across physical devices and screen readers.
- Real AM Premium provider requests and production rate limiting (rate limiting must be enforced by the upstream service or a stateful edge/backend layer).
- Real-world image processing performance on low-memory mobile devices.

Deployment
Deploy the complete folder contents, including `netlify/functions/am-prem.js`, to Netlify. The service worker cache version was bumped so deployed clients can refresh their app shell.


UI/UX Pro Max visual update
- Reworked the interface toward accessible Neumorphism in light and dark themes.
- Added animated Border Draw outlines to primary controls and interactive tool surfaces.
- Changed bottom navigation to expanding active tabs (icon-only inactive tabs).
- Added one-shot typing animation to page and tool headings while preserving accessible labels.
- Added scroll-triggered Mask Reveal for major content groups.
- Respects prefers-reduced-motion and the saved reduced-motion setting.
- Bumped the Service Worker cache version to v130261221.
