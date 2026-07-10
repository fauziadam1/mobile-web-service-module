const cacheName = "pwa";

const filesToCache = [
  "/",
  "/index.html",
  "/game.html",
  "/manifest.json",
  "/vite.svg",
];

self.addEventListener("install", (e) => {
  console.log("[ServiceWorker] - Install");
  e.waitUntil(
    caches.open(cacheName).then((cache) => {
      console.log("[ServiceWorker] - Caching app shell");
      return cache.addAll(filesToCache);
    }),
  );
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  console.log("[ServiceWorker] - Activating");
  e.waitUntil(
    caches
      .keys()
      .then((keys) => {
        return Promise.all(
          keys.map((key) => {
            if (key !== cacheName) {
              console.log("[ServiceWorker] - Removing old cache", key);
              return caches.delete(key);
            }
          }),
        );
      })
      .then(() => {
        return self.clients.claim();
      }),
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => {
      return cached || fetch(event.request);
    }),
  );
});
