const CACHE_NAME = "six-course-review-shell-v20261226-physics-notes-01-metal-ch02-notes16-paper158-cnc159-ch09notes-cncPDF-ch09quiz-ch06bank-notes174-laser176-ch01-special177-print178-exam179-fluid-thinking180-thermo182-metal186-quote187b-metal189-thermo191-metal195-linear196-angle199-fluid201-flow202-cut204-chip205-types206-gear207-grind208-links209-datum210-cast213-linear218-thermo221-thermo223-thermo224-cast226-drill228-bonus229";
const CORE_FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./assets/portal.css",
  "./assets/portal.js?v=187b",
  "./assets/announcements.css",
  "./assets/announcement-data.js",
  "./assets/announcements.js",
  "./courses/thermodynamics/网站/announcements.js",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/icon-maskable-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const requestUrl = new URL(request.url);
  if (requestUrl.origin !== self.location.origin) return;

  if (request.mode === "navigate" || request.destination === "iframe") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          return response;
        })
        .catch(() => caches.match(request).then((cached) => cached || caches.match("./index.html")))
    );
    return;
  }

  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      })
      .catch(() => caches.match(request))
  );
});
