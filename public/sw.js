/* eslint-disable no-restricted-globals */
// Zelk 离线 Service Worker
// 策略：
// - 预缓存应用外壳（首页 / 工具页 / 零上传 / 关于 / manifest），保证离线可打开。
// - 页面导航：网络优先，失败回退缓存，保证内容更新及时且离线可用。
// - 静态资源（/_next/static、图标、字体、wasm 等）：缓存优先 + 后台更新。
// - 跨域请求（如 R2 上的大模型）不拦截，交由 IndexedDB / 浏览器缓存处理。
const VERSION = 'v1';
const PRECACHE = `zelk-precache-${VERSION}`;
const RUNTIME = `zelk-runtime-${VERSION}`;
const APP_SHELL = ['/', '/tools', '/no-upload', '/about', '/manifest.webmanifest'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(PRECACHE)
      .then((cache) => cache.addAll(APP_SHELL))
      .catch(() => undefined)
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== PRECACHE && key !== RUNTIME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  // 只处理同源请求；跨域（模型等）不介入
  if (url.origin !== self.location.origin) return;

  // 页面导航：网络优先 → 缓存 → 首页兜底
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(PRECACHE).then((cache) => cache.put(request, copy)).catch(() => undefined);
          return response;
        })
        .catch(async () => {
          return (
            (await caches.match(request)) ||
            (await caches.match('/')) ||
            Response.error()
          );
        })
    );
    return;
  }

  // 其它 GET：缓存优先 + 后台更新
  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const copy = response.clone();
            caches
              .open(RUNTIME)
              .then((cache) => cache.put(request, copy))
              .catch(() => undefined);
          }
          return response;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
