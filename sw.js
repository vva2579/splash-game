/* Splash service worker. The build fills in the file list and version (see vite.config.ts).
 * Pages come from the network first, so a reload always gets the current game and an old copy can never block an update.
 * A new worker waits until every Splash window is closed, so files an open game may still need are never deleted under it. */
const VERSION = '0410360cdc56', FILES = ["","apple-touch-icon.png","assets/bagel-fat-one-latin-400-normal-kWt3xej3.woff2","assets/baloo-2-devanagari-wght-normal-uUtaqOn1.woff2","assets/baloo-2-extra-wght-normal-BNLT4Me0.woff2","assets/baloo-2-latin-wght-normal-1SDdMPn3.woff2","assets/card-D67oWxL1.webp","assets/carousel-CcSsonOK.webp","assets/clipboard-CYtQgX1u.webp","assets/cloud-Bo9qkrgO.webp","assets/crate-D8J1Mvxr.webp","assets/definitions-CEWMPoWI.js","assets/dist-WqJyy259.js","assets/drip-Da-RHzAM.webp","assets/esm-APl18mJN.js","assets/esm-BFPVozT6.js","assets/esm-Cdq0WCB5.js","assets/esm-DozcDWYJ.js","assets/frame--8u6XRdd.webp","assets/friends-B1C2LnPv.webp","assets/google-CaIPdFJo.js","assets/greenhouse-Bi_McPOM.webp","assets/halfpipe-DOukYmqZ.webp","assets/hanger-CeLE9yVc.webp","assets/header-DzV-4vWN.webp","assets/index-BWm9VEHP.js","assets/index-CrvQ1yp1.css","assets/loopback-CiQCJVKT.js","assets/noodle-BE5i_riU.webp","assets/onest-latin-wght-normal-Dun_Rd-l.woff2","assets/p2p-DD8SuzI9.js","assets/panel-Be_oyPrB.webp","assets/plank-79wAgFrM.webp","assets/plank-in--IkboAem.webp","assets/play-BE8V0u42.webp","assets/preload-helper-Tajvzt7p.js","assets/prism-BbtoK7EF.webp","assets/profile-5omdkuUM.js","assets/roller-kGoyigk0.webp","assets/s-blue-DxsTrtdb.webp","assets/s-green-9N4BKbRV.webp","assets/s-orange-BGItySdO.webp","assets/s-pink-2Dv5M3te.webp","assets/s-teal-BnFXxmjW.webp","assets/s-yellow-CMjCP46q.webp","assets/skydepot-Cw88U1Nc.webp","assets/square-BETh70rX.webp","assets/stall-BxTqsVyU.webp","assets/stand-prSK5HvU.webp","assets/store-_TbitAyx.js","assets/ticket-DCvqfJcp.webp","assets/tidepool-DA5U7e23.webp","assets/web-BVWEZwYy.js","assets/web-BmITqPxB.js","assets/web-ZULr09me.js","icon-192.png","icon-512.png","manifest.webmanifest"], NAME = 'splash-' + VERSION, SHELL = new URL('./', self.registration.scope).href;
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(new URL(f, SHELL), { cache: 'reload' }))))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('splash-') && n !== NAME).map(n => caches.delete(n)))).then(() => self.clients.claim())));
const saved = async r => (await caches.open(NAME)).match(r, { ignoreSearch: true });
async function page(request) {
  const cached = await saved(SHELL), stop = new AbortController(), t = cached && setTimeout(() => stop.abort(), 4000);
  try { const r = await fetch(request, { signal: stop.signal }); return r.status >= 500 && cached ? cached : r; } catch (err) { if (cached) return cached; throw err; } finally { clearTimeout(t); }
}
async function asset(request) {
  const hit = await saved(request); if (hit) return hit; const r = await fetch(request);
  if (r.ok && !(r.headers.get('content-type') || '').includes('text/html')) { const copy = r.clone(); void caches.open(NAME).then(c => c.put(request, copy)).catch(() => {}); } return r;
}
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url); if (q.method !== 'GET' || !u.href.startsWith(SHELL)) return; const path = u.href.slice(SHELL.length).split('?')[0];
  if (q.mode === 'navigate') { if (path === '' || path === 'index.html') e.respondWith(page(q)); } else if (path.startsWith('assets/') || FILES.includes(path)) e.respondWith(asset(q));
});
