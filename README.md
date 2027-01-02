# Ruffsdale Gun Club — Version 3.0

**Tagline:** Strong Membership. Rich History.

A mobile-friendly static website for Ruffsdale Gun Club, Ruffs Dale, Pennsylvania.

## Files
- `index.html` — page structure and navigation
- `style.css` — responsive visual design
- `app.js` — calendar, news cards, gallery and photo viewer
- `content.js` — editable club events, news and gallery captions
- `store.js` — demonstration merchandise interest list (no checkout or payment)
- `assets/` — club photographs and promotional graphics
- `wrangler.jsonc` — Cloudflare Worker static-assets configuration

## Local preview
Open `index.html` in a modern browser. For best results, run a local static server from this directory (for example `python -m http.server 8000`) and visit `http://localhost:8000`.

## Cloudflare deployment
The included `wrangler.jsonc` is configured for the existing Worker `weathered-smoke-2582` and serves static assets from the repository root. Cloudflare's Git integration is configured to deploy the `main` branch. During development, keep changes on `v3-development`; merge or copy approved changes to `main` only when ready to publish.

## Updating events and news
Edit `content.js`. Dates must use `YYYY-MM-DD`. Do not add unconfirmed dates, times, prices, winners or event details. The calendar automatically displays events from today onward in the browser's local display; club dates are shown exactly as entered.

## Confirmed information included
- Ruffsdale Gun Club traces its history to 1895.
- Address: 741 State Route 31, Ruffs Dale, PA 15679.
- New Year's Day 2027 Calcutta: 43 shooters; winner Ian D.
- New Year's Day schedule details: doors 9:00 AM, auction 10:00 AM.
- Lewis scoring: combined 16-yard and handicap scores. The discussed program is 25 16-yard targets plus 50 handicap targets (75 total).
- Previously discussed Lewis class structure: 4 classes for 40+ shooters, 3 for 20–39, 2 for fewer than 20.
- Previously discussed Calcutta payout split: 60% buyer / 40% shooter; event announcement should confirm the split.

## Items intentionally marked as provisional
- Jan. 3, 2027 open-day listing is explicitly marked provisional because it was carried forward from the earlier January schedule and has not been reconfirmed.
- Merchandise availability and prices must be confirmed by the club. The interest list is not a real order system.
- No online payments, membership transactions, donation collection or actual store checkout are enabled.
- The Friends of Ruffsdale section is informational. It does not solicit or process donations.

## Version 3.0 scope
- Calendar and upcoming events
- New Year's Day Calcutta recap
- Calcutta and Lewis introductory rules
- Club history section
- Club photo gallery using supplied Ruffsdale assets
- Merchandise catalog preview
- Friends of Ruffsdale informational section
Version 3 preview deployment enabled.


## Version 3.0 update in this package
- Marked the Jan. 3 open-day listing as provisional in the calendar so visitors are told to confirm before travelling.
- Made the combined Lewis scoring explanation explicit: 16-yard hits plus handicap hits, using the discussed 25 + 50 target program.
- Clarified that Calcutta payout details and tie procedures must be confirmed in each event announcement.
- Retained the supplied club photographs and current informational merchandise preview.
