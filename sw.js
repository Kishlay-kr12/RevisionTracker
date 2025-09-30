self.addEventListener("install", event => {
  event.waitUntil(
    caches.open("revision-cache").then(cache => {
      return cache.addAll([
        "index.html",
        "manifest.json",
        "sw.js"
        // add icons here if you create them
      ]);
    })
  );
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});
