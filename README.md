# Ruffsdale Gun Club website prototype

## Publish on GitHub Pages
1. Create a new public repository, e.g. `Ruffsdale-Gun-Club`.
2. Extract the ZIP. Upload the files and assets folder directly into the repository root (index.html must be at the root).
3. Commit the files to main. In Settings > Pages, choose Deploy from a branch, main, / (root), then Save.
4. Open the Pages URL shown by GitHub. For local preview, open index.html in a browser after extraction.

## Maintain
- `content.js`: edit the events, news and photos arrays. Upcoming dates expire automatically based on Eastern time. Use YYYY-MM-DD. Only general club/community dates are populated in this prototype.
- `assets/`: add photos using lowercase descriptive filenames; the current image loader expects WebP files. All supplied images are retained in this directory, even if not displayed.
- `style.css`: theme colors and layout. The footer style selector previews Heritage, Modern sports and Community; selection persists in the browser.
- `index.html`: navigation, static copy, contact details.
- `app.js`: renders content and gallery viewer.

This is a static site: email is the submission workflow; no accounts, member uploads, admin portal, or database are implemented. Confirm dates, photo permissions, public contact info and copy before publishing. The prototype intentionally uses community-oriented content rather than reproducing all shooting-related advertisements. For a future domain, configure GitHub Pages custom domain and DNS; relative asset paths are already used. Do not commit private membership information to a public repository.

## Demo club store (V2)
The store is a static prototype. Add items, adjust quantities, review and simulate an order. No personal information, payment, order transmission, persistence, or redeemable credit is implemented. Hat price ($20) and design are placeholders; mug price ($10) is from the supplied poster; ten-round card ($50) is the proposed offer. For later deployment, evaluate a provider that supports the club’s activities and requirements, hosted checkout for approved products, inventory, tax, receipts and secure fulfillment. Never put payment secrets in GitHub Pages. Product data are in store.js.
Cloudflare automatic deployment connected - January 2027.
