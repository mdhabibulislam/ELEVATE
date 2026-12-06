/* Cache only public assets, never private user data or API responses. */
const CACHE = 'elevate-public-v1';
const PUBLIC = ['/offline.html','/icons/icon-192.png','/icons/icon-512.png','/icons/apple-touch-icon.png','/manifest.webmanifest'];
self.addEventListener('install', event => { event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(PUBLIC))); });
self.addEventListener('activate', event => { event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('elevate-public-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('message', event => { if (event.data?.type === 'SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('fetch', event => {
 const request=event.request; const url=new URL(request.url);
 if (request.method !== 'GET' || url.origin !== self.location.origin) return;
 if (request.mode === 'navigate') { event.respondWith(fetch(request).catch(() => caches.match('/offline.html').then(r => r || Response.error()))); return; }
 if (!url.pathname.startsWith('/_next/static/') && !PUBLIC.includes(url.pathname)) return;
 event.respondWith(caches.match(request).then(hit => hit || fetch(request).then(response => {if(response.ok) { const copy=response.clone(); event.waitUntil(caches.open(CACHE).then(cache => cache.put(request,copy)).catch(()=>{})); } return response; })));
});
