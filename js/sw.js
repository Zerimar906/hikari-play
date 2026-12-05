const CACHE_NAME = "hikari-play-v1";
const ASSETS_TO_CACHE = [
  "./",
  "./login.html",
  "./editar-perfil.html",
  "./perfil.html",
  "./index.html",
  "./img/Logo.png",
  "./img/Logo2.png",
  "./css/style.css",
  "./css/perfil.css",
  "./css/guia.css",
  "./css/radio.css",
  "./css/peliculas.css",
  "./css/series.css",
  "./css/reproductor.css",
  "./css/fichas.css",
  "./js/auth.js",
  "./js/guia.js",
  "./js/cloud-profile.js",
  "./js/sw.js",
  "./js/reproductor.js",
  "./js/fichas.js",
  "./js/radio.js",
  "./js/peliculas.js",
  "./js/series.js",
  "./js/index.js",
  "./js/analytics.js",
  "./js/ads.js",
  "./js/adsense.js",
  "./js/adsense-async.js",
  "./js/adsense-async2.js",
  "./js/adsense-async3.js",
  "./js/adsense-async4.js",
  "./js/adsense-async5.js",
  "./js/adsense-async6.js",
  "./js/adsense-async7.js",
  "./js/adsense-async8.js",
  "./js/adsense-async9.js",
  "./js/adsense-async10.js",
  "./js/adsense-async11.js",
  "./js/adsense-async12.js",
  "./js/adsense-async13.js",  
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);

  // Dejar pasar intactas las peticiones externas (Firebase, Google OAuth, Discord, GitHub, CDNs)
  if (url.origin !== self.location.origin) {
    return;
  }

  event.respondWith(
    (async () => {
      try {
        const networkResponse = await fetch(req);
        if (networkResponse && networkResponse.ok) {
          const cache = await caches.open(CACHE_NAME);
          cache.put(req, networkResponse.clone());
        }
        return networkResponse;
      } catch (err) {
        const cached = await caches.match(req);
        if (cached) return cached;
        return new Response("Sin conexión", {
          status: 503,
          statusText: "Service Unavailable",
          headers: { "Content-Type": "text/plain; charset=utf-8" }
        });
      }
    })()
  );
});