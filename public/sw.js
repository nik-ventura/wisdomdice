// Service worker «Кубика Мудростей»: нужен, чтобы браузер предлагал установить приложение,
// и чтобы оно открывалось без сети. Стратегия — «сначала сеть»: новые мудрости приходят сразу,
// а кэш используется, только если сети нет. API синхронизации не кэшируем.
const CACHE = "wisdoms-v3";
const SHELL = ["/", "/wisdoms.js", "/questions.js", "/manifest.webmanifest", "/icon-192.png", "/icon-512.png", "/icon-180.png", "/cube.png", "/favicon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin || url.pathname.startsWith("/api/") || url.pathname.startsWith("/stats")) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || (req.mode === "navigate" ? caches.match("/") : undefined)))
  );
});
