const CACHE_NAME = "hikari-play-v2.0.0";
const ASSETS_TO_CACHE = [
  "./",
  "./login.html",
  "./editar-perfil.html",
  "./perfil.html",
  "./index.html",
  "./radio.html",
  "./actions.html",
  "./intro.html",
  "./ajustes.html",
  "./anime.html",
  "./peliculas.html",
  "./series.html",
  "./doramas.html",
  "./reproductor.html",
  "./aviso-de-privacidad.html",
  "./compartir.html",
  "./series.html",
  "./buscar.html",
  "./css/intro.css",
  "./css/index.css",
  "./css/editar-perfil.css",
  "./css/perfil.css",
  "./css/radio.css",
  "./css/ajustes.css",
  "./css/guia.css",
  "./css/anime.css",
  "./css/peliculas.css",
  "./css/series.css",
  "./css/doramas.css",
  "./css/reproductor.css",
  "./css/aviso-de-privacidad.css",
  "./css/compartir.css",
  "./css/buscar.css",
  "./js/intro.js",
  "./js/auth.js",
  "./js/no-zoom.js",
  "./js/guia.js",
  "./js/settings-sync.js",
  "./js/i18n.js",
  "./js/cloud-profile.js",   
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