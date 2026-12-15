"use strict";

// 旅遊日誌 PWA service worker
// 原則：places.json 永遠先抓網路最新版（協同寫入即時生效），沒網路才用快取。
const CACHE = "travel-log-v4";
const SHELL = ["./", "index.html", "viewer.css", "viewer.js", "manifest.webmanifest", "icon-192.png?v=avatar1", "icon-512.png?v=avatar1", "apple-touch-icon.png?v=avatar1", "places.json"];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // 收藏資料：network-first，確保 Codex / Grok / Muse 剛寫入的也看得到
  if (url.pathname.endsWith("/places.json") || url.pathname.endsWith("places.json")) {
    event.respondWith(
      fetch(request)
        .then(response => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then(cache => cache.put("places.json", copy));
          }
          return response;
        })
        .catch(() => caches.match("places.json", { ignoreSearch: true }))
    );
    return;
  }

  // 頁面導覽：network-first，離線時回到快取首頁
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).catch(() => caches.match("index.html", { ignoreSearch: true }))
    );
    return;
  }

  // 其他靜態檔：stale-while-revalidate
  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then(cached => {
      const network = fetch(request).then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then(cache => cache.put(request, copy));
        }
        return response;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
