var cacheName = "team-page";
var cacheAssets = [
  "./team/js",
  "./team/team.html",
  "./team/team.js",
  "./team/main.js",
  "./team/index.css",
];

self.addEventListener("install", (event) => {
  console.log("installing");

  event.waitUntil(
    caches.open(cacheName).then((cache) => {
      console.log(`service worker: caching files: ${cache}`);
      cache.addAll(cacheAssets).then(() => self.skipWaiting());
    }),
  );
});

self.addEventListener("activate", (e) => {
  console.log("Service worker: Activated");

  e.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache != cacheName) {
            console.log("Serivce worker: cleaning old cache");
          }
        }),
      );
    }),
  );
});

self.addEventListener("fetch", (e) => {
  console.log("Service Worker: Fetching");
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const resClone = res.clone();
        caches.open(cacheName).then((cache) => {
          // Add response to cache
          cache.put(e.request, resClone);
        });
        return res;
      })
      .catch((err) => caches.match(e.request).then((res) => res)),
  );
});
