const CACHE_NAME = "stay-scheduled-shell-v10";
const APP_SHELL = [
    "./index.html",
    "./privacy.html",
    "./routines.html",
    "./focus.html",
    "./progress.html",
    "./goals.html",
    "./plus.html",
    "./style.css",
    "./script.js",
    "./supabase-config.js",
    "./manifest.json",
    "./images/panda-192.png",
    "./images/panda-512.png",
    "./images/panda.png",
    "./images/icon-progress.png",
    "./images/icon-routines.png",
    "./images/icon-home.png",
    "./images/icon-focus.png",
    "./images/icon-goals.png",
    "./images/stay-scheduled-logo.png"
];

self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(APP_SHELL))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys()
            .then(keys => Promise.all(
                keys
                    .filter(key => key.startsWith("stay-scheduled-shell-") &&
                        key !== CACHE_NAME)
                    .map(key => caches.delete(key))
            ))
            .then(() => self.clients.claim())
    );
});

self.addEventListener("fetch", event => {
    const request = event.request;
    const url = new URL(request.url);

    if (
        request.method !== "GET" ||
        url.origin !== self.location.origin
    ) {
        return;
    }

    if (request.mode === "navigate") {
        event.respondWith(
            fetch(request)
                .then(response => {
                    if (response.ok) {
                        return caches.open(CACHE_NAME)
                            .then(cache => cache.put(request, response.clone()))
                            .then(() => response);
                    }
                    return response;
                })
                .catch(() => caches.match(request)
                    .then(cached => cached || caches.match("./index.html")))
        );
        return;
    }

    event.respondWith(
        caches.match(request)
            .then(cached => cached || fetch(request))
    );
});

self.addEventListener("notificationclick", event => {
    event.notification.close();
    const destination = event.notification.data?.url || "./index.html";
    let targetUrl = new URL(destination, self.registration.scope);

    if (
        targetUrl.origin !== self.location.origin ||
        !targetUrl.href.startsWith(self.registration.scope)
    ) {
        targetUrl = new URL("./index.html", self.registration.scope);
    }

    event.waitUntil(
        self.clients.matchAll({
            type: "window",
            includeUncontrolled: true
        }).then(async clients => {
            for (const client of clients) {
                if (client.url.startsWith(self.registration.scope)) {
                    await client.focus();
                    if (client.url !== targetUrl.href && "navigate" in client) {
                        await client.navigate(targetUrl.href);
                    }
                    return;
                }
            }

            return self.clients.openWindow(targetUrl.href);
        })
    );
});
