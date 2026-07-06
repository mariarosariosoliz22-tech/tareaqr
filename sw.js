const CACHE_NAME = "qr-tool-v1";
const FILES_TO_CACHE = [
    "qr.html",
    "manifest.json",
    "icon.svg"
];

// Se ejecuta una sola vez, cuando el navegador instala el Service Worker.
// Aquí guardamos en caché los archivos propios de la app.
self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(FILES_TO_CACHE))
    );
    self.skipWaiting();
});

// Se ejecuta cuando el Service Worker toma el control.
// Borra cachés viejos si en el futuro cambias CACHE_NAME.
self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
        )
    );
    self.clients.claim();
});

// Se ejecuta en cada petición (cargar el html, css, etc).
// Si el archivo está en caché lo sirve desde ahí (funciona offline);
// si no, lo pide a internet como siempre.
self.addEventListener("fetch", (event) => {
    event.respondWith(
        caches.match(event.request).then((cached) => cached || fetch(event.request))
    );
});
