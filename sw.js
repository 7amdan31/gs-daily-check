// Ground Station Daily Check — V4 Service Worker
// Caches every app file so the iPad works fully offline after the first online launch.
// To publish an update: change CACHE below, upload, then open the app once with Wi-Fi.
const CACHE = "gs-checklist-v4-20261208-2";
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
    const page = url.pathname.endsWith("admin.html") ? "./admin.html" : "./index.html";
    event.respondWith(
      Promise.race([fetch(req), timeout(NAV_TIMEOUT_MS)])
        .then(res => {
          if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(page, copy)); }
          return res;
        })
        .catch(() => caches.match(page, { ignoreSearch: true }).then(r => r || caches.match("./index.html")))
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
