/* HISTORY / 365 · 离线缓存（导航走网络优先，保证能拿到新版本） */
const VERSION = "h365-v2.0.8";
const SHELL = [
  "./",
  "./index.html",
  "./v4.html",
  "./data/days.json",
  "./data/index.json",
  "./data/titles.json",
  "./data/notice.json",
  "./data/globe.json",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function put(req, res) {
  if (!res || !res.ok) return;
  const copy = res.clone();
  caches.open(VERSION).then(c => c.put(req, copy)).catch(() => {});
}

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  let url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== location.origin) return;

  /* 页面导航：先拿网络，失败再用缓存，确保更新能生效 */
  if (req.mode === "navigate" || url.pathname.endsWith(".html")) {
    e.respondWith(
      fetch(req).then(res => {
        put(req, res);
        return res;
      }).catch(() =>
        caches.match(req, { ignoreSearch: true }).then(hit => hit || caches.match("./v4.html"))
      )
    );
    return;
  }

  /* 数据与静态资源：先给缓存，同时后台更新 */
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => {
      const net = fetch(req).then(res => {
        put(req, res);
        return res;
      }).catch(() => null);
      if (hit) return hit;
      return net.then(res => res || new Response("", { status: 504, statusText: "offline" }));
    })
  );
});

self.addEventListener("message", e => {
  if (e.data && e.data.type === "skip-waiting") self.skipWaiting();
});
