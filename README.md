# Shanti Guru Foods — storefront prototype

A responsive, enquiry-led storefront concept based on the public pages of Shanti Guru Industries Limited.

## Files
- `index.html` — storefront content and page sections
- `styles.css` — responsive visual design
- `hero2.css` / `hero2.js` — the current hero (light editorial layout, floating products, parallax). The previous dark hero is kept as `index-hero-v1.html`.
- `effects.css` / `effects.js` — optional motion layer (hero animation, parallax, particles, scroll reveal, tilt). Delete both plus their tags in `index.html` to remove all effects; respects `prefers-reduced-motion`.
- `app.js` — product filtering, enquiry basket, quantity controls and email enquiry actions

## Run locally
Open `index.html` in a modern browser. The Google Fonts import is optional; the page falls back to Georgia and Arial if the font service is unavailable.

## Important implementation notes
- The reference website does not publish consumer prices, detailed SKU specifications, stock levels, delivery rules or payment/checkout terms. The site therefore uses **Price on request** and an **Enquiry basket**, rather than inventing prices or pretending to process payments.
- The product page identifies soya chunks and two Imli confectionery variants. The site records the stated 40-piece box format only for the Imli variants. Soya pack size is left for confirmation.
- The package graphics are CSS mock-ups and are not the verified retail packaging. Replace them with approved product photographs and brand artwork before launch.
- The current prototype does not send form submissions to a server. It opens the visitor's configured email app addressed to `rclretail@gmail.com`. For production, connect the forms to a secure backend/CRM and add validation, spam protection and privacy consent.
- No online payment, shipping, inventory or tax calculation has been implemented. Those require confirmed business rules and integrations.
- Regulated categories mentioned by the source website are not offered for online purchase in this storefront.

## Source pages reviewed
- https://shanti-guru-industries-new-website.vercel.app/
- https://shanti-guru-industries-new-website.vercel.app/company.html
- https://shanti-guru-industries-new-website.vercel.app/products.html
- https://shanti-guru-industries-new-website.vercel.app/board.html
- https://shanti-guru-industries-new-website.vercel.app/investors.html
- https://shanti-guru-industries-new-website.vercel.app/contact.html
