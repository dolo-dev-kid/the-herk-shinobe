# PGE Merch Store — Power Grind Entertainment

Official merch tab for The Hurk Shinobe: `/merch.html` on https://the-hurk-shinobe-app.onrender.com/merch.html
Brand: **PGE — Power Grind Entertainment** (Joshua Byrd / Shinobe5).
Status: placeholder integration — branding + print-shop links live, products appear after Joshua uploads designs and a real checkout URL exists. No fake products or checkout.

## Print shops (Joshua starts here)

### 1. Printful — https://www.printful.com
Print-on-demand: tees, hoodies, hats, mugs, posters. No inventory.
1. Go to https://www.printful.com → Sign up (free account, email/password or Google/Apple/Facebook). Verify email.
2. Dashboard → Stores → create/connect a store (Quick Store if offered, or connect Shopify/WooCommerce/Etsy later).
3. Product catalog → pick item → upload design (PNG, transparent background, big file = clean print) → place it → set colors/sizes.
4. Set retail price (your profit = price minus Printful base + shipping). Add payout/billing info in Printful only — never in chat or repo.
5. Publish, copy the live product/store link, send it to Dolo (or open a PR) to wire into `merch.html`.
Help: https://help.printful.com

### 2. Apliiq — https://www.apliiq.com
Streetwear/private-label: embroidery, woven labels, relabeling, premium blanks.
Note spelling: **Apliiq** (A-P-L-I-I-Q).
1. Go to https://www.apliiq.com → Create account (free). Verify email.
2. Connect a store (Shopify/WooCommerce/Etsy/Wix) under Stores, or save designs first.
3. Product catalog → pick garment → Customize → upload artwork → print/embroidery/label options → save design.
4. Add to store, set retail price. Add payment method in Apliiq only before orders process — never in chat or repo.
5. Publish, copy live product/store link, send to Dolo to wire into `merch.html`.
Help: https://help.apliiq.com/portal/en/kb/articles/how-to-sign-up-for-apliiq
Publish guide: https://help.apliiq.com/portal/en/kb/articles/how-to-create-and-publish-print-on-demand-products

## Wiring live products into this tab
- Send: product picture/mockup, name, price, sizes, colors, live checkout link.
- Then `merch.html` gets a product card per item; buy button = provider/store checkout link.
- Env names only if API sync is added later: `PRINTFUL_API_KEY`, `APLIIQ_API_KEY`, `STORE_CHECKOUT_URL`, `MERCH_ADMIN_PIN` — values in Render only, never chat/repo.
- Separate merch repo scaffold plan stays in `docs/merch-store-repo.md` (`the-hurk-shinobe-merch`) if the store outgrows this tab.

## Rules
- Order a sample of each design before pushing it hard.
- Designs you own/have rights to only.
- Never paste passwords, PINs, API keys, or card details in chat.
