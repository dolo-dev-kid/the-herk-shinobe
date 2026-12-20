const test=require('node:test'),assert=require('node:assert'),fs=require('fs');
const thumbnail=require('../lib/thumbnail');
test('link thumbnail is a JPEG',()=>{const b=thumbnail.buffer('/og-image.jpg');assert.ok(b&&b.length>50000);assert.strictEqual(b[0],0xff);assert.strictEqual(b[1],0xd8)});
test('icons exist',()=>{for(const p of ['/icon-512.jpg','/icon-192.jpg','/icon-180.jpg','/icon-32.jpg'])assert.ok(thumbnail.buffer(p)?.length>500,p)});
test('home uses absolute og/twitter thumbnail',()=>{const h=fs.readFileSync(__dirname+'/../index.html','utf8');assert.match(h,/property="og:image" content="https:\/\/the-hurk-shinobe-app\.onrender\.com\/og-image\.jpg"/);assert.match(h,/name="twitter:card" content="summary_large_image"/);assert.match(h,/rel="apple-touch-icon"[^>]+\/icon-180\.jpg/)});
test('manifest icons',()=>{const m=JSON.parse(fs.readFileSync(__dirname+'/../manifest.webmanifest','utf8'));assert.ok(m.icons.some(i=>i.src==='/icon-512.jpg'&&i.sizes==='512x512'));assert.ok(m.icons.some(i=>i.src==='/icon-192.jpg'&&i.sizes==='192x192'))});
