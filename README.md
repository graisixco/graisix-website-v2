# GRAISIX Technologies — one-page site

A static, accessible GRAISIX homepage with in-page sections for the brand, areas of exploration, projects, founder and vision. Privacy, terms, cookies and refunds remain as separate supporting policy pages. A custom `404.html` is also included.

## Build characteristics

- Plain HTML, CSS and JavaScript. There is no package manifest or installed dependency tree.
- System fonts and local SVG art. No analytics, advertisements, remote fonts, third-party embeds, login, database or API are included.
- The privacy, terms, cookie and refund pages describe the current static site, operator and contact route.
- The footer links to the public feedback and support email. No web form is enabled; a static page cannot provide server-side validation, spam filtering or rate limiting by itself.
- Analytics, advertising, social widgets and third-party embeds are not enabled. The cookie notice stores only an essential preference in browser local storage.
- The source has a CSP meta policy. GitHub Pages does not provide a project-level response-header configuration here, so headers such as HSTS, `X-Frame-Options`, `X-Content-Type-Options` and a response CSP must be configured at the hosting/CDN layer.

## Publishing

The requested deployment target is `https://graisixco.github.io/graisix-website-v2/`. This repository is separate from `graisixco/graisix`.

GitHub Pages serves this site over HTTPS. Confirm the published URL and certificate after the branch is deployed.

