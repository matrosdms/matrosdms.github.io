# MatrosDMS — Landing Page

Marketing microsite for [MatrosDMS](https://github.com/matrosdms/matrosdms), a
local-first document management system. Plain static HTML/CSS/JS — **no build
step, no dependencies**.

Published at <https://matrosdms.github.io>. This replaces the old
`matrosdms-website` repo (and the paid `matrosdms.com` hosting) — GitHub Pages
serves it for free.

## Run locally

A tiny zero-dependency Node server is included, so there's nothing to install:

```bash
npm run serve          # → http://localhost:5050
PORT=8080 npm run serve
```

Or open `site/index.html` directly in a browser.

## Structure

```
site/                 # the deployable static site (this is what Pages publishes)
├── index.html        # the whole landing page: hero, features, workflow, stack, deploy, contact
├── 404.html          # custom not-found page
├── style.css         # styles (dark theme, accent #3b9eff)
├── main.js           # nav, scroll-reveal, copy buttons, runtime-assembled contact address
├── favicon.svg       # four-square logo / favicon
├── screenshot.jpg    # dashboard screenshot (also the OG/Twitter link-preview image)
├── robots.txt
├── sitemap.xml
└── site.webmanifest
server.js             # zero-dep static server for `npm run serve`
package.json          # scripts only — no deps
.github/workflows/deploy.yml   # GitHub Pages deploy (Actions, on push to main)
```

## Contact address

The contact address is a Firefox Relay mask, assembled at runtime in `main.js`
so it never appears in the HTML source for scrapers. To change it, edit the
`email` parts array in `site/main.js` — nothing in the HTML needs touching.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which uploads `./site`
and publishes it to GitHub Pages. Enable it once under
**Settings → Pages → Build and deployment → Source: GitHub Actions**.

## License

AGPL-3.0-or-later, matching the main MatrosDMS project.
