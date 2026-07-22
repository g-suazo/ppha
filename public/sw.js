const CACHE_VERSION = "v2";
const CACHE_PREFIX = "ppha-pwa";
const APP_SHELL_CACHE = `${CACHE_PREFIX}-app-shell-${CACHE_VERSION}`;
const STATIC_CACHE = `${CACHE_PREFIX}-static-${CACHE_VERSION}`;
const IMAGE_CACHE = `${CACHE_PREFIX}-images-${CACHE_VERSION}`;
const API_CACHE = `${CACHE_PREFIX}-api-${CACHE_VERSION}`;
const API_HOSTS = new Set(["cmsfe3xc5.bookcdn.net:8443"]);
const API_TIMEOUT_MS = 5000;
const MAX_RUNTIME_IMAGES = 60;
const PRECACHE_URLS = ["/", "/offline.html", "/manifest.webmanifest", "/icons/icon-192x192.png", "/icons/icon-512x512.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(precacheAppShell().then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys()
    .then((names) => Promise.all(names
      .filter((name) => name.startsWith(CACHE_PREFIX) && ![APP_SHELL_CACHE, STATIC_CACHE, IMAGE_CACHE, API_CACHE].includes(name))
      .map((name) => caches.delete(name))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);

  if (request.destination === "image" && (url.origin === self.location.origin || API_HOSTS.has(url.host))) {
    event.respondWith(staleWhileRevalidateImage(request, event));
  } else if (API_HOSTS.has(url.host)) {
    event.respondWith(networkFirstApi(request));
  } else if (url.origin !== self.location.origin) {
    return;
  } else if (request.mode === "navigate") {
    event.respondWith(networkFirstNavigation(request));
  } else if (isCacheableStaticAsset(request, url)) {
    event.respondWith(cacheFirstAsset(request));
  }
});

async function precacheAppShell() {
  const cache = await caches.open(APP_SHELL_CACHE);
  await Promise.all(PRECACHE_URLS.map(async (url) => {
    try {
      await cache.add(new Request(url, { cache: "reload" }));
    } catch {
      // A missing optional resource must not prevent installation.
    }
  }));

  const homeResponse = await cache.match("/");
  if (!homeResponse) return;
  const staticCache = await caches.open(STATIC_CACHE);
  await Promise.all(getDocumentAssetUrls(await homeResponse.text()).map(async (url) => {
    try {
      const response = await fetch(url, { cache: "reload" });
      if (response.ok && isValidAssetResponse(response)) await staticCache.put(url, response);
    } catch {
      // Runtime caching can fill this asset later.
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

async function networkFirstApi(request) {
  const cache = await caches.open(API_CACHE);
  try {
    const response = await fetchWithTimeout(request, API_TIMEOUT_MS);
    if (!response.ok) {
      const cached = await cache.match(request);
      return cached || response;
    }
    await cache.put(request, response.clone());
    return response;
  } catch (error) {
    const cached = await cache.match(request);
    if (cached) return cached;
    throw error;
  }
}

async function staleWhileRevalidateImage(request, event) {
  const cache = await caches.open(IMAGE_CACHE);
  const cached = await cache.match(request);
  const update = fetch(request).then(async (response) => {
    if ((response.ok || response.type === "opaque") && isValidAssetResponse(response)) {
      await cache.put(request, response.clone());
      await trimCache(cache, MAX_RUNTIME_IMAGES);
    }
    return response;
  });

  if (cached) {
    event.waitUntil(update.catch(() => undefined));
    return cached;
  }
  try {
    return await update;
  } catch {
    return (await caches.match("/icons/icon-512x512.png")) || Response.error();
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

function fetchWithTimeout(request, timeoutMs) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  return fetch(request, { signal: controller.signal }).finally(() => clearTimeout(timeout));
}

async function trimCache(cache, maximumEntries) {
  const keys = await cache.keys();
  await Promise.all(keys.slice(0, Math.max(0, keys.length - maximumEntries)).map((key) => cache.delete(key)));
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
    if (match[1].startsWith("/assets/") && !/\.(?:mp4|webm|mp3|wav)(?:$|\?)/i.test(match[1])) urls.add(match[1]);
  }
  return [...urls];
}
