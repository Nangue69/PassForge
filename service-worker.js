const CACHE_NAME = "passforge-v1.2.1";

const APP_ASSETS = [
    "./",
    "./index.html",
    "./manifest.json",

    "./CSS/styles.css",

    "./js/app.js",
    "./js/clipboard.js",
    "./js/dom.js",
    "./js/generator.js",
    "./js/history.js",
    "./js/i18n.js",
    "./js/settings.js",
    "./js/storage.js",
    "./js/strength.js",
    "./js/theme.js",
    "./js/ui.js",

    "./img/check-mark-circle-icon.svg",
    "./img/copy-svgrepo-com.svg",
    "./img/eye-off-svgrepo-com.svg",
    "./img/eye-svgrepo-com.svg",
    "./img/key-password-svgrepo-com.svg",
    "./img/password-management-svgrepo-com.svg"
];

self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => cache.addAll(APP_ASSETS))
    );
});

self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => {
                return Promise.all(
                    keys
                        .filter((key) => key !== CACHE_NAME)
                        .map((key) => caches.delete(key))
                );
            })
    );
});

self.addEventListener("fetch", (event) => {
    event.respondWith(
        caches.match(event.request)
            .then((cachedResponse) => {
                return cachedResponse || fetch(event.request);
            })
    );
});