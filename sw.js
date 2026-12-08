// Floor Planner offline cache — version 541c2cf127d6
const CACHE = "floor-planner-541c2cf127d6";
const FILES = ["./", "index.html", "sem1.html", "sem2.html", "sem1-import.html", "sem2-import.html", "manifest.webmanifest", "sem1-import.webmanifest", "sem2-import.webmanifest", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  // network first, always checking the server for a newer copy (so an update shows on the very next visit), cache when offline
  e.respondWith(fetch(e.request.url, {cache: "no-cache"}).then(r => { if (r.redirected) return Response.redirect(r.url, 302); const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || caches.match("index.html"))));
});
