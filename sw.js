// Ground Station Daily Check — V4 Service Worker
// Caches every app file so the iPad works fully offline after the first online launch.
// To publish an update: change CACHE below, upload, then open the app once with Wi-Fi.
const CACHE = "gs-checklist-v4-20261209-1";
const CACHE_PREFIX = "gs-checklist-v4-";
const APP_FILES = [
  "./",
  "./index.html",
  "./admin.html",
  "./styles.css",
  "./core.js",
  "./staff.js",
  "./admin.js",
  "./pdf-lib.min.js",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./apple-touch-icon.png"
];
const NAV_TIMEOUT_MS = 2500;

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE)
      // cache: "reload" skips the browser HTTP cache so a new version is really fetched
      .then(cache => cache.addAll(APP_FILES.map(url => new Request(url, { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith(CACHE_PREFIX) && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function timeout(ms) { return new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), ms)); }

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Pages: try the network briefly (to pick up updates), otherwise serve the cached page at once.
  if (req.mode === "navigate") {
    const page = new URL(url.pathname.endsWith("admin.html") ? "./admin.html" : "./index.html", self.registration.scope).href;
    const fromCache = () => caches.open(CACHE)
      .then(c => c.match(page).then(r => r || c.match(new URL("./", self.registration.scope).href)))
      .then(r => r || caches.match(page, { ignoreSearch: true }))
      .then(r => r || new Response(
        "<!doctype html><meta name=viewport content='width=device-width'><body style='font:18px -apple-system;padding:40px'>" +
        "<h2>Not saved for offline yet</h2><p>Connect to Wi-Fi, open the app once and wait until the top shows <b>Online · offline ready</b>.</p>",
        { headers: { "Content-Type": "text/html; charset=utf-8" } }));
    event.respondWith(
      Promise.race([fetch(req), timeout(NAV_TIMEOUT_MS)])
        .then(res => {
          // Safari refuses redirected responses for navigations, so only cache clean 200s
          if (res && res.ok && !res.redirected) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(page, copy)); }
          return res && res.ok ? res : fromCache();
        })
        .catch(fromCache)
    );
    return;
  }

  // Everything else: cache first (files are versioned by CACHE).
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(cached => cached || fetch(req).then(res => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }))
  );
});
