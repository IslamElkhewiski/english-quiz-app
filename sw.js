/* Sentence Quiz. Copyright (c) 2026 Black Stone. All rights reserved. */
/* Sentence Quiz — service worker
   - App files: network first (so edits show up immediately), cache as the offline fallback. */
const VERSION = 'sq-app-1.1.8';
const SHELL = ['./', 'index.html', 'style.css', 'app.js', 'dialogs.js', 'manifest.json', 'icon.svg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL).then(() => Promise.all(['icons/apple-touch-icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/blackstone-logo.png', 'voice-words.json', 'my-sentences.js'].map(u => c.add(u).catch(() => { }))))).then(() => self.skipWaiting()));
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
    e.respondWith(networkFirst(e));
  } else if (/(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(staleWhileRevalidate(req));
  }
});

const NET_WAIT = 2500;   // slow connection: open from the cache after this, and keep updating it in the background

async function networkFirst(e) {
  const req = e.request;
  const net = caches.open(VERSION).then(cache => {
    const res = fetch(req, { cache: 'no-cache' });
    e.waitUntil(res.then(r => (r.status === 200 ? cache.put(req, r.clone()) : null)).catch(() => { }));
    return res;
  });
  const cache = await caches.open(VERSION);
  const hit = (await cache.match(req, { ignoreSearch: true })) || (req.mode === 'navigate' ? await cache.match('index.html') : null);
  if (!hit) return net;
  // Big voice files: open from the phone at once, refresh quietly for next time.
  if (/\/voice-[^/]*\.json$/.test(new URL(req.url).pathname) && req.cache !== 'no-store') return hit;
  return Promise.race([net.catch(() => hit), new Promise(ok => setTimeout(() => ok(hit), NET_WAIT))]);
}

async function staleWhileRevalidate(req) {
  const cache = await caches.open(VERSION);
  const hit = await cache.match(req);
  const net = fetch(req).then(res => { if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone()); return res; }).catch(() => null);
  return hit || (await net) || Response.error();
}
