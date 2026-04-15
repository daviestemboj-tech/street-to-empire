/*
 * Starter service worker for the lightweight PWA shell.
 * This keeps the app entry files available offline while gameplay systems are
 * still being built in later slices.
 */

const CACHE_NAME = "street-to-empire-shell-v1";
const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./src/main.js",
  "./src/app-shell.js",
  "./src/register-sw.js",
  "./src/state/app-state.js",
  "./src/ui/components/hud-shell.js",
  "./src/ui/components/event-card-shell.js",
  "./src/ui/components/progression-shell.js",
  "./src/ui/screens/home-hub-screen.js",
  "./src/data/stages/chapter1-stages.js",
  "./src/data/profiles/player-profiles.js",
  "./src/data/districts/chibolya.js",
  "./src/data/event-categories/chapter1-event-categories.js",
  "./src/data/story-chains/chapter1-story-chains.js",
  "./src/styles/tokens.css",
  "./src/styles/app.css"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") {
    return;
  }

  const requestUrl = new URL(event.request.url);

  if (requestUrl.origin !== self.location.origin) {
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }

      return fetch(event.request).then((networkResponse) => {
        if (networkResponse && networkResponse.ok) {
          const responseClone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseClone);
          });
        }

        return networkResponse;
      });
    })
  );
});
