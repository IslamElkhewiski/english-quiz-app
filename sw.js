/* Sentence Quiz. Copyright (c) 2026 Black Stone. All rights reserved. */
/* Sentence Quiz — service worker
   - App files: cache first (opens instantly), refreshed in the background. */
const VERSION = 'sq-app-1.6.1';
/* Voice files live in their own cache. Its name must not start with "sq-", so updates never delete it. */
const VOICE = 'quiz-voice', VOICE_FILE = /\/voice-(words|dialog|tap)(-\d+)?\.json$/;
const SHELL = ['./', 'index.html', 'style.css', 'data.js', 'app.js', 'dialogs.js', 'manifest.json', 'icon.svg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' }))).then(() => Promise.all(['icons/apple-touch-icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/blackstone-logo.png', 'my-sentences.js', 'listen.js'].map(u => c.add(u).catch(() => { }))))).then(() => saveOldVoice()).then(() => caches.open(VOICE)).then(v => Promise.all(['voice-words.json', 'voice-tap.json'].map(u => v.match(u).then(hit => hit || v.add(u)).catch(() => { })))).then(() => self.skipWaiting()));
});

/* Older versions kept the voice files with the app: copy them over before the old cache is deleted. */
async function saveOldVoice() {
  const voice = await caches.open(VOICE);
  for (const k of await caches.keys()) {
    if (!k.startsWith('sq-')) continue;
    const old = await caches.open(k);
    for (const req of await old.keys()) {
      if (!VOICE_FILE.test(new URL(req.url).pathname) || await voice.match(req)) continue;
      const res = await old.match(req);
      if (res) await voice.put(req, res);
    }
  }
}

self.addEventListener('activate', e => {
  e.waitUntil(
    saveOldVoice()
      .then(() => caches.keys())
      .then(keys => Promise.all(keys.filter(k => k.startsWith('sq-') && k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    e.respondWith(cacheFirst(e, VOICE_FILE.test(url.pathname) ? VOICE : VERSION));
  } else if (/(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(staleWhileRevalidate(req));
  }
});

/* Open from the phone at once, and fetch the newer copy in the background for next time.
   The Update button deletes the saved copies first, so it still gets the new version immediately. */
async function cacheFirst(e, name) {
  const req = e.request, page = req.mode === 'navigate';
  const cache = await caches.open(name);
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
