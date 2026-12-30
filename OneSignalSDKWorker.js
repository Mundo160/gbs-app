importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js");

// Offline reading: keep a copy of the app on the phone.
// Internet first, so updates show at once; the saved copy is used only when there is no internet.
const CACHE = "gbs-offline-1";
const FIREBASE = "https://www.gstatic.com/firebasejs/12.4.0/";
const APP = ["./", "meditations.js", "lessons.js","books.js", "manifest.json", "GBS_logo.jpg"];
const EXTRA = ["firebase-app.js", "firebase-auth.js", "firebase-firestore-lite.js"].map(f => FIREBASE + f);

self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => Promise.all([...APP, ...EXTRA].map(u => c.add(new Request(u, { cache: "reload" })).catch(() => {})))));
});

self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  const ours = url.origin === location.origin && url.href.startsWith(self.registration.scope);
  if (e.request.method !== "GET" || !(ours || url.href.startsWith(FIREBASE))) return;
  let key = url.origin + url.pathname; // ?r=..., ?d=... are the same page
  if (key.endsWith("/index.html")) key = key.slice(0, -"index.html".length);
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const net = fetch(e.request).then(res => { if (res.ok) cache.put(key, res.clone()); return res });
    const saved = await cache.match(key);
    if (!saved) return net;
    net.catch(() => {});
    // on a very weak connection, don't keep the reader waiting
    const slow = new Promise(done => setTimeout(() => done(saved), 4000));
    return Promise.race([net.then(res => res.ok ? res : saved, () => saved), slow]);
  })());
});
