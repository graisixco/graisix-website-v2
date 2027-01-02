# GRAISIX Technologies — one-page site

A static, accessible GRAISIX homepage with in-page sections for the brand, areas of exploration, projects, founder and vision. Privacy, terms, cookies and refunds remain as separate supporting policy pages. A custom `404.html` is also included.

## Build characteristics

- Plain HTML, CSS and JavaScript. There is no package manifest or installed dependency tree.
- System fonts and local SVG art. No analytics, advertisements, remote fonts, third-party embeds, login, database or API are included.
- The privacy notice is draft wording that describes this source only. Hosting logs, operator/contact details and applicable jurisdiction still need confirmation.
- No contact form is enabled because the recipient and submission service have not been verified. A static page cannot provide server-side validation, spam filtering or rate limiting by itself.
- Policy pages use `noindex` until the operator and final policy details are confirmed.
- The source has a CSP meta policy. GitHub Pages does not provide a project-level response-header configuration here, so headers such as HSTS, `X-Frame-Options`, `X-Content-Type-Options` and a response CSP must be configured at the hosting/CDN layer.

## Publishing

This development repository is separate from the live `graisixco/graisix` repository. Do not attach `graisix.com` or publish this version until the legal/contact details and final hosting configuration are confirmed. The canonical metadata and sitemap currently point at the planned `https://graisix.com/` destination.

After the final deployment target is selected, enable HTTPS at the host, confirm the certificate is ready, then enable the provider's HTTPS enforcement. The current branch does not deploy a live site.

