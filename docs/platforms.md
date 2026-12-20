# All-platform packaging — The Hurk Shinobe
Live PWA: manifest.webmanifest + sw.js + logo.svg icons, standalone, theme #a80000.
- Web/Render: node server.js (render.yaml), health /health.
- Google Play: TWA via Bubblewrap/PWABuilder from live HTTPS URL; needs PNG 192/512 maskable icons exported from logo, assetlinks.json with signing fingerprint, Play developer account + tester track. Digital goods/merch checkout must follow Play payments policy; booking deposits are real-world services.
- Apple iOS: installable PWA (Safari Share > Add to Home Screen) today; App Store wrap via Capacitor/PWABuilder iOS package, Apple Developer $99/yr, review needs native value beyond webview.
- Microsoft Store: PWABuilder package from live URL, Partner Center, MSIX upload, screenshots/age rating.
- Amazon Fire: WebView/Capacitor signed .aab later.
Icons TODO before store submit: export 192/512 PNG + maskable from logo.svg (SVG in manifest now).
