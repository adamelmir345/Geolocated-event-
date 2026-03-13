// Service Worker pour le mode hors-ligne
const CACHE_NAME = 'geoevent-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/src/main.tsx',
  '/src/App.tsx',
];

// Installation du Service Worker
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        return cache.addAll(urlsToCache);
      })
  );
});

// Activation du Service Worker
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// Stratégie de cache: Network First, puis Cache
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Ne pas intercepter les requêtes POST, PUT, DELETE, PATCH
  if (request.method !== 'GET') {
    return; // Laisser passer sans interception
  }

  // Ne pas mettre en cache les requêtes vers Google Maps API (tous les domaines Google)
  const isGoogleMaps = url.hostname.includes('googleapis.com') || 
                       url.hostname.includes('google.com') ||
                       url.hostname.includes('gstatic.com') ||
                       url.hostname.includes('googleusercontent.com') ||
                       url.hostname.includes('ggpht.com');
  
  if (isGoogleMaps) {
    return; // Laisser passer sans interception
  }

  // Ne pas mettre en cache les requêtes vers l'API backend
  if (url.pathname.startsWith('/api')) {
    return; // Laisser passer sans interception
  }

  // Ne pas mettre en cache les requêtes vers le serveur de développement Vite
  if (url.hostname === 'localhost' && (url.pathname.startsWith('/@') || url.pathname.includes('node_modules'))) {
    return; // Laisser passer sans interception
  }

  // Intercepter uniquement les requêtes GET pour les assets statiques
  event.respondWith(
    fetch(request)
      .then((response) => {
        // Ne mettre en cache que les réponses valides et cacheables
        if (response && response.status === 200 && response.type === 'basic' && response.ok) {
          // Vérifier que la réponse est clonable avant de la mettre en cache
          try {
            const responseToCache = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(request, responseToCache).catch(() => {
                // Ignorer silencieusement les erreurs de cache
              });
            });
          } catch (err) {
            // Ignorer les erreurs de clonage
          }
        }
        return response;
      })
      .catch(() => {
        // Si le réseau échoue, utiliser le cache uniquement pour les assets statiques
        return caches.match(request);
      })
  );
});

