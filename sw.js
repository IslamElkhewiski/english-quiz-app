/* Sentence Quiz — service worker
   - App files: network first (so edits show up immediately), cache as the offline fallback.
   - Audio: cached after the first play (works offline), with Range support so Safari/iOS can seek.
   When you REPLACE an audio file, change AUDIO_CACHE (e.g. 'sq-audio-2'). New audio files need nothing. */
const VERSION = 'sq-app-14';
const AUDIO_CACHE = 'sq-audio-1';
const SHELL = ['./', 'index.html', 'style.css', 'app.js', 'manifest.json', 'icon.svg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('sq-') && k !== VERSION && k !== AUDIO_CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    if (/\/audio\/[^/]+\.(mp3|mp4|m4a|wav|ogg)$/i.test(url.pathname)) e.respondWith(audioResponse(req));
    else e.respondWith(networkFirst(req));
  } else if (/(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(staleWhileRevalidate(req));
  }
});

async function networkFirst(req) {
  const cache = await caches.open(VERSION);
  try {
    const res = await fetch(req, { cache: 'no-cache' });
    if (res && res.status === 200) cache.put(req, res.clone());
    return res;
  } catch (err) {
    const hit = (await cache.match(req, { ignoreSearch: true })) || (req.mode === 'navigate' ? await cache.match('index.html') : null);
    if (hit) return hit;
    throw err;
  }
}

async function staleWhileRevalidate(req) {
  const cache = await caches.open(VERSION);
  const hit = await cache.match(req);
  const net = fetch(req).then(res => { if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone()); return res; }).catch(() => null);
  return hit || (await net) || Response.error();
}

function mimeFor(url, fallback) {
  if (fallback) return fallback;
  if (/\.mp3$/i.test(url)) return 'audio/mpeg';
  if (/\.(mp4|m4a)$/i.test(url)) return 'audio/mp4';
  if (/\.wav$/i.test(url)) return 'audio/wav';
  return 'audio/ogg';
}

async function audioResponse(req) {
  try {
    const cache = await caches.open(AUDIO_CACHE);
    let full = await cache.match(req.url);
    if (!full) {
      const net = await fetch(req.url);                       // always the whole file, never a partial one
      if (!net || net.status !== 200) return fetch(req);
      await cache.put(req.url, net.clone());
      full = net;
    }
    const range = req.headers.get('range');
    if (!range) return full;
    const m = /bytes=(\d*)-(\d*)/.exec(range);
    if (!m) return full;
    const buf = await full.arrayBuffer();
    const size = buf.byteLength;
    let start = m[1] ? parseInt(m[1], 10) : 0;
    let end = m[2] ? parseInt(m[2], 10) : size - 1;
    if (!m[1] && m[2]) { start = Math.max(0, size - parseInt(m[2], 10)); end = size - 1; }   // "last N bytes"
    end = Math.min(end, size - 1);
    if (start > end || start >= size) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + size } });
    return new Response(buf.slice(start, end + 1), {
      status: 206,
      statusText: 'Partial Content',
      headers: {
        'Content-Type': mimeFor(req.url, full.headers.get('Content-Type')),
        'Content-Range': 'bytes ' + start + '-' + end + '/' + size,
        'Content-Length': String(end - start + 1),
        'Accept-Ranges': 'bytes'
      }
    });
  } catch (err) {
    return fetch(req);
  }
}
