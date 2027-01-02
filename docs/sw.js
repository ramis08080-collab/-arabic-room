/* Arabic Room — Service Worker (офлайн-оболочка и умное кэширование REST без перехвата Range-запросов аудио на iOS) */
const V = 'ar-v208';
const SHELL = 'shell-' + V, STATIC = 'static-' + V, API = 'api-' + V;
const PRE = ['./', 'index.html', 'chat.html', 'remote.html', 'fonts/fonts.css', 'manifest.webmanifest', 'manifest-chat.webmanifest', 'manifest-remote.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => Promise.allSettled(PRE.map((u) => c.add(u)))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => !k.endsWith('-' + V)).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('message', (e) => {
  if (e.data === 'clear-api') e.waitUntil(caches.delete(API));
});

async function netFirst(req, cache, fresh) {
  try {
    const r = await fetch(fresh ? new Request(req, { cache: 'no-cache' }) : req);
    if (r.ok) {
      const c = await caches.open(cache);
      c.put(req, r.clone());
    }
    return r;
  } catch (err) {
    const m = await caches.match(req, { ignoreVary: true });
    if (m) return m;
    throw err;
  }
}

async function swr(req, cache) {
  const m = await caches.match(req);
  const p = fetch(req)
    .then((r) => {
      if (r.ok || r.type === 'opaque') caches.open(cache).then((c) => c.put(req, r.clone()));
      return r;
    })
    .catch(() => m);
  return m || p;
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (req.mode === 'navigate') {
    e.respondWith(netFirst(req, SHELL, true).catch(() => caches.match('index.html')));
    return;
  }
  if (u.hostname.endsWith('.supabase.co')) {
    if (u.pathname.startsWith('/storage/v1/object/public/')) return;
    if (u.pathname.startsWith('/rest/v1/')) {
      e.respondWith(netFirst(req, API));
      return;
    }
    return;
  }
  if (u.origin === location.origin || u.hostname.endsWith('fonts.googleapis.com') || u.hostname.endsWith('fonts.gstatic.com')) {
    e.respondWith(swr(req, STATIC));
  }
});
