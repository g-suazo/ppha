const CACHE_VERSION = "v1";
const CACHE_PREFIX = "ppha-pwa";
const APP_SHELL_CACHE = `${CACHE_PREFIX}-app-shell-${CACHE_VERSION}`;
const STATIC_CACHE = `${CACHE_PREFIX}-static-${CACHE_VERSION}`;
const PRECACHE_URLS = [
  "/",
  "/offline.html",
  "/manifest.webmanifest",
  "/icons/icon-192x192.png",
  "/icons/icon-512x512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(precacheAppShell().then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((names) => Promise.all(
        names
          .filter((name) => name.startsWith(CACHE_PREFIX) && ![APP_SHELL_CACHE, STATIC_CACHE].includes(name))
          .map((name) => caches.delete(name)),
      ))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  if (request.method !== "GET" || url.pathname.startsWith("/api/")) return;
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(networkFirstNavigation(request));
    return;
  }

  if (isCacheableStaticAsset(request, url)) {
    event.respondWith(cacheFirstAsset(request));
  }
});

async function precacheAppShell() {
  const cache = await caches.open(APP_SHELL_CACHE);
  await cache.addAll(PRECACHE_URLS);

  const homeResponse = await cache.match("/");
  if (!homeResponse) return;

  const html = await homeResponse.text();
  const assetUrls = getDocumentAssetUrls(html);
  const staticCache = await caches.open(STATIC_CACHE);
  await Promise.all(assetUrls.map(async (url) => {
    const response = await fetch(url, { cache: "reload" });
    if (response.ok && isValidAssetResponse(response)) {
      await staticCache.put(url, response);
    }
  }));
}

async function networkFirstNavigation(request) {
  const cache = await caches.open(APP_SHELL_CACHE);

  try {
    const response = await fetch(request);
    if (response.ok && isHtmlResponse(response)) await cache.put(request, response.clone());
    return response;
  } catch {
    return (await cache.match(request)) || (await cache.match("/")) || (await cache.match("/offline.html"));
  }
}

async function cacheFirstAsset(request) {
  const cache = await caches.open(STATIC_CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;

  const response = await fetch(request);
  if (response.ok && isValidAssetResponse(response)) await cache.put(request, response.clone());
  return response;
}

function isCacheableStaticAsset(request, url) {
  if (request.destination === "video" || request.destination === "audio") return false;
  return url.pathname.startsWith("/assets/") || /\.(?:avif|css|gif|ico|jpe?g|js|png|svg|webmanifest|webp|woff2?)$/i.test(url.pathname);
}

function isValidAssetResponse(response) {
  return !/\btext\/html\b/i.test(response.headers.get("content-type") || "");
}

function isHtmlResponse(response) {
  return /\btext\/html\b/i.test(response.headers.get("content-type") || "");
}

function getDocumentAssetUrls(html) {
  const urls = new Set();
  const pattern = /\b(?:src|href)=["']([^"']+)["']/gi;
  let match;
  while ((match = pattern.exec(html))) {
    if (match[1].startsWith("/assets/") && !/\.(?:mp4|webm|mp3|wav)(?:$|\?)/i.test(match[1])) {
      urls.add(match[1]);
    }
  }
  return [...urls];
}
