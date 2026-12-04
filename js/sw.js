const CACHE_NAME = "hikari-play-v4";
const ASSETS_TO_CACHE = [
  "../",
  "../index.html",
  "../login.html",
  "../perfil.html",
  "../editar-perfil.html",
  "../css/style.css",
  "../css/index.css",
  "../css/anime.css",
  "../css/accion.css",
  "../css/buscador.css",
  "../css/editar-perfil.css",
  "../css/doramas.css",
  "../css/peliculas.css",
  "../css/series.css",
  "../css/chat.css",
  "./js/auth.js",
  "./js/no-zoom.js",
  "./js/sw.js",
  "../img/Logo.png",
  "../aviso-de-privacidad.html",
  "../compartir.html"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
