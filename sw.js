// Service Worker de la shell. NUNCA cachea respuestas de Apps Script ni datos del POS.
const VERSION = 'zk-pos-shell-v5';
const ESTATICOS = [
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ESTATICOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  // Solo gestionamos GET del mismo origen (la shell). El iframe de Apps Script queda fuera.
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;

  // Navegación: red primero; si no hay red, la shell cacheada (que muestra el aviso de sin conexión).
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).catch(() => caches.match('./index.html')));
    return;
  }

  // Iconos y manifest: caché primero.
  e.respondWith(caches.match(req).then(r => r || fetch(req)));
});
