// Gifts HQ app: makes the page installable and opens a "you're offline" screen instead of an error.
// Admin data is never cached: every request goes to the network.
const SHELL = "/gifts-hq";
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open("gifts-hq").then(c => c.add(SHELL)).catch(() => {})); });
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.mode !== "navigate") return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open("gifts-hq").then(c => c.put(SHELL, copy)).catch(() => {}); return r; })
    .catch(() => caches.match(SHELL).then(r => r || new Response("You're offline. Connect to the internet and open Gifts HQ again.", { headers: { "Content-Type": "text/plain; charset=utf-8" } }))));
});
