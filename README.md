# Tankflora public site (Jekyll theme for GitHub Pages)

The marketing home page and the legal pages. Publish it only after the app is live on both the App Store and
Google Play: the home page has a download button for each.

## Files to copy

Copy these into the root of the public `tankflora-legal` repository. For the first publish on the custom
domain, push them only at step 4 of "Custom domain" below: `CNAME` and `_config.yml` must wait for DNS.

- `_config.yml`
- `index.html`
- `delete-account.md`
- `CNAME`, `robots.txt`
- `_layouts/default.html`, `_layouts/home.html`
- `_includes/store-buttons.html`, `_includes/hero-tank.html`,
  `_includes/social-meta.html`
- `assets/style.css`, `assets/home.css`, `assets/home.js`, `assets/icon.png`,
  `assets/share.png`
- `assets/app-store-badge.svg`, `assets/google-play-badge.png`
- `assets/1-tanks.jpg`, `assets/2-overview.jpg`, `assets/3-graph.jpg`, `assets/4-activity.jpg`,
  `assets/5-setup.jpg`
- `privacy-policy.md` and `terms-of-service.md` from `docs/` (one folder up from here)

Do not copy this README. Delete the old `index.md` in the public repository, or it competes with `index.html`
for the home page. GitHub Pages builds the site by itself (Settings, Pages, Deploy from a branch, main, root).

## Custom domain (owner)

The site is served at `https://tankflora.net/`. Do these in order. Builds made before 2026-12-05 link to
`jojoengineer.github.io/tankflora-legal` (newer code links to `tankflora.net`), and pushing `CNAME` sets the
custom domain at once, which redirects the old links to `tankflora.net` whether or not it works yet.

**Do not push `_config.yml` or `CNAME` before step 3 is done.** The new `_config.yml` has an empty `baseurl`,
which breaks the CSS and the links while the site is still under `/tankflora-legal/`.

1. Verify the domain in GitHub (your account's Settings, Pages, Add a domain) with the `TXT` record it gives
   you, and keep that record.
2. At the DNS provider, point the apex at GitHub Pages with `A` records `185.199.108.153`, `185.199.109.153`,
   `185.199.110.153` and `185.199.111.153` (check GitHub's current list). Remove any other apex `A` and `AAAA`
   records. Optionally add `www` as a `CNAME` to `jojoengineer.github.io`. Keep the mail records (`MX` and
   `TXT`) as they are.
3. Wait until `tankflora.net` resolves to those addresses and no others (`dig tankflora.net A +short` and
   `dig tankflora.net AAAA +short`).
4. Push `CNAME` and `_config.yml` together, with the other files listed above. In the repository's Settings,
   Pages, check that Custom domain shows `tankflora.net`.
5. Once the certificate is issued, turn on Enforce HTTPS.
6. Check that the old links still arrive, by redirect, at the new domain over HTTPS:
   `https://jojoengineer.github.io/tankflora-legal/terms-of-service.html`,
   `https://jojoengineer.github.io/tankflora-legal/privacy-policy.html` and
   `https://jojoengineer.github.io/tankflora-legal/delete-account.html`.
7. Add `tankflora.net` in Google Search Console and submit `https://tankflora.net/sitemap.xml`.

## Google Play button

Android releases together with iOS, so `show_google_play` is `true` in `_config.yml`. Publish only when both
store listings are live. Setting it to `false` hides the Google Play badge and the home page's mentions of
Android.

## Keeping the page true

The plan table copies `COMPARISON_ROWS` in `frontend/aquariumtracker/src/data/paywall.ts`. Change both
together, and check the data section against `docs/privacy-policy.md`.

The reminder in the hero copies `reminderContent` from
`frontend/aquariumtracker/src/data/reminder-schedule.ts`. Change both together.
