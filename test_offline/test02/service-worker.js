"@@@@";

const CACHE_NAME = "my-site-cache-v1";
const OFFLINE_URL = "/offline.html";
const urlsToCache = [
  "/",
  "/index.html",
  "/offline.html",
  "/styles.css",
  "/logo.png",
];

// 安裝事件：預先快取必要的資源
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log("快取資源中...");
      return cache.addAll(urlsToCache);
    })
  );
});

// 啟動事件：激活新版本的 Service Worker
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((cacheName) => {
            // 清除舊的快取
            return cacheName !== CACHE_NAME;
          })
          .map((cacheName) => caches.delete(cacheName))
      );
    })
  );
});

// 攔截請求並提供離線支援
self.addEventListener("fetch", (event) => {
  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request).catch(() => caches.match(OFFLINE_URL))
    );
  } else {
    event.respondWith(
      caches.match(event.request).then((response) => {
        return response || fetch(event.request);
      })
    );
  }
});
