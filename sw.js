// ═══════════════════════════════════════════════════
// B.A.T. BetterAdhesiveTracking – Service Worker
// Offline-First Caching Strategy
// ═══════════════════════════════════════════════════

const CACHE_NAME = 'bat-v1.2';
const OFFLINE_URL = 'bat-klebprotokoll.html';

// Files to cache on install
const PRECACHE_URLS = [
  'bat-klebprotokoll.html',
  'manifest.json',
  'icon-192.png',
  'icon-512.png',
  'icon-maskable.png',
  'apple-touch-icon.png',
  // Google Fonts
  'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;500;600;700;800&family=Barlow:wght@300;400;500;600&display=swap',
];

// CDN resources (cache on first use)
const CDN_HOSTS = [
  'cdnjs.cloudflare.com',
  'fonts.gstatic.com',
  'fonts.googleapis.com',
];

// ── Install: Precache core assets ──────────────────
self.addEventListener('install', event => {
  console.log('[BAT SW] Installing v' + CACHE_NAME);
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('[BAT SW] Precaching core files');
        // Cache local files first (ignore CDN failures)
        return cache.addAll(PRECACHE_URLS.filter(u => !u.startsWith('http')))
          .then(() => {
            // Try CDN files, but don't fail install if they're unavailable
            return Promise.allSettled(
              PRECACHE_URLS
                .filter(u => u.startsWith('http'))
                .map(url => cache.add(url).catch(e => console.warn('[BAT SW] CDN cache miss:', url)))
            );
          });
      })
      .then(() => self.skipWaiting())
  );
});

// ── Activate: Clean old caches ─────────────────────
self.addEventListener('activate', event => {
  console.log('[BAT SW] Activating');
  event.waitUntil(
    caches.keys()
      .then(cacheNames => {
        return Promise.all(
          cacheNames
            .filter(name => name !== CACHE_NAME)
            .map(name => {
              console.log('[BAT SW] Deleting old cache:', name);
              return caches.delete(name);
            })
        );
      })
      .then(() => self.clients.claim())
  );
});

// ── Fetch: Serve from cache, fallback to network ───
self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET and browser-internal requests
  if (request.method !== 'GET') return;
  if (url.protocol === 'chrome-extension:') return;

  // Camera / media streams — never cache
  if (request.url.includes('getUserMedia') ||
      request.destination === 'video' ||
      request.destination === 'audio') return;

  // Strategy: Cache First for CDN assets (fonts, libs)
  if (CDN_HOSTS.some(host => url.hostname.includes(host))) {
    event.respondWith(cacheFirst(request));
    return;
  }

  // Strategy: Network First for the main app (get updates)
  // Fall back to cache if offline
  if (url.pathname.endsWith('.html') || url.pathname === '/' || url.pathname.endsWith('/')) {
    event.respondWith(networkFirst(request));
    return;
  }

  // Strategy: Cache First for all other local assets
  event.respondWith(cacheFirst(request));
});

// ── Cache First strategy ───────────────────────────
async function cacheFirst(request) {
  const cached = await caches.match(request);
  if (cached) return cached;

  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, response.clone());
    }
    return response;
  } catch (e) {
    console.warn('[BAT SW] Cache first failed:', request.url);
    return new Response('Offline – Ressource nicht verfügbar', {
      status: 503,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' }
    });
  }
}

// ── Network First strategy ─────────────────────────
async function networkFirst(request) {
  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, response.clone());
    }
    return response;
  } catch (e) {
    // Offline — serve from cache
    const cached = await caches.match(request);
    if (cached) {
      console.log('[BAT SW] Serving from cache (offline):', request.url);
      return cached;
    }
    // Last resort: serve the main app
    return caches.match(OFFLINE_URL) || new Response('Offline', { status: 503 });
  }
}

// ── Background Sync: Queue failed PDF emails ───────
self.addEventListener('sync', event => {
  if (event.tag === 'sync-protocols') {
    console.log('[BAT SW] Background sync: protocols');
    // Future: sync queued protocols to server
  }
});

// ── Push Notifications (future use) ───────────────
self.addEventListener('push', event => {
  if (!event.data) return;
  const data = event.data.json();
  self.registration.showNotification(data.title || 'B.A.T.', {
    body: data.body || 'Neue Benachrichtigung',
    icon: 'icon-192.png',
    badge: 'icon-192.png',
    tag: 'bat-notification',
    data: data,
  });
});
