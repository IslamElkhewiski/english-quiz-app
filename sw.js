/* Sentence Quiz. Copyright (c) 2026 Black Stone. All rights reserved. */
/* Sentence Quiz — service worker
   - App files: cache first (opens instantly), refreshed in the background. */
const VERSION = 'sq-app-1.2.2';
const SHELL = ['./', 'index.html', 'style.css', 'app.js', 'dialogs.js', 'manifest.json', 'icon.svg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' }))).then(() => Promise.all(['icons/apple-touch-icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/blackstone-logo.png', 'voice-words.json', 'my-sentences.js'].map(u => c.add(u).catch(() => { }))))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('sq-') && k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    e.respondWith(cacheFirst(e));
  } else if (/(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(staleWhileRevalidate(req));
  }
});

/* Open from the phone at once, and fetch the newer copy in the background for next time.
   The Update button deletes the saved copies first, so it still gets the new version immediately. */
async function cacheFirst(e) {
  const req = e.request, page = req.mode === 'navigate';
  const cache = await caches.open(VERSION);
  const hit = await cache.match(page ? 'index.html' : req, { ignoreSearch: true });
  const net = fetch(req, { cache: 'no-cache' });
  e.waitUntil(net.then(r => (r.status === 200 ? cache.put(page ? 'index.html' : req, r.clone()) : null)).catch(() => { }));
  // The voice builder asks for 'no-store' files: it must get the server's copy.
  return hit && req.cache !== 'no-store' ? hit : net.catch(err => { if (hit) return hit; throw err; });
}

async function staleWhileRevalidate(req) {
  const cache = await caches.open(VERSION);
  const hit = await cache.match(req);
  const net = fetch(req).then(res => { if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone()); return res; }).catch(() => null);
  return hit || (await net) || Response.error();
}
