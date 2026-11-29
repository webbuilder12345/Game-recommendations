const CACHE_NAME = "game-recommendations-v1";

const FILES_TO_CACHE = [
    "/Game-recommendations/",
    "/Game-recommendations/index.html",
    "/Game-recommendations/home.html",
    "/Game-recommendations/favorites.html",
    "/Game-recommendations/Minecraft.html",
    "/Game-recommendations/manifest.json"
];

// Install and save the website files
self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(FILES_TO_CACHE);
        })
    );
});

// Load saved files when possible
self.addEventListener("fetch", (event) => {
    event.respondWith(
        caches.match(event.request).then((cachedFile) => {
            if (cachedFile) {
                return cachedFile;
            }

            return fetch(event.request).then((response) => {
                if (response.ok) {
                    const copy = response.clone();
                    caches.open(CACHE_NAME).then((cache) => {
                        cache.put(event.request, copy);
                    });
                }

                return response;
            });
        })
    );
});