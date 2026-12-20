# Merch store repo scaffold plan
Create repo: dolo-dev-kid/the-hurk-shinobe-merch (separate, per Dolo; merch tab here links to it once live).
Brand: PGE — Power Grind Entertainment merch store (see docs/pge-merch-store.md).
Stack: static storefront + Printful (https://www.printful.com) and Apliiq (https://www.apliiq.com) print-on-demand (no inventory), product JSON, cart -> provider checkout link (no card data in app), drops announced via fan signup email list.
Env names only: PRINTFUL_API_KEY, APLIIQ_API_KEY, STORE_CHECKOUT_URL, MERCH_ADMIN_PIN.
Tabs sync: merch.html here is the PGE placeholder tab; it becomes live product cards / link/embed when store URLs exist.
