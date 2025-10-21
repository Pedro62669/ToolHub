const CACHE_NAME = 'toolhub-v1.0.0';
const STATIC_CACHE_NAME = 'toolhub-static-v1.0.0';
const DYNAMIC_CACHE_NAME = 'toolhub-dynamic-v1.0.0';

// Arquivos estáticos para cache
const STATIC_FILES = [
  '/ToolHub/',
  '/ToolHub/index.php',
  '/ToolHub/manifest.json',
  '/ToolHub/assets/css/style.css',
  '/ToolHub/assets/css/pdf-editor.css',
  '/ToolHub/assets/js/app.js',
  '/ToolHub/assets/js/webtools.js',
  '/ToolHub/assets/js/init.js',
  '/ToolHub/assets/js/theme-manager.js',
  '/ToolHub/assets/js/pdf-canvas-editor.js',
  '/ToolHub/assets/js/admin.js',
  '/ToolHub/api/data/tools.json'
];

// URLs que devem ser sempre buscadas da rede
const NETWORK_FIRST_URLS = [
  '/ToolHub/api/',
  '/ToolHub/admin.php'
];

// URLs que podem ser servidas do cache primeiro
const CACHE_FIRST_URLS = [
  '/ToolHub/assets/',
  '/ToolHub/manifest.json'
];

// Instalação do Service Worker
self.addEventListener('install', (event) => {
  console.log('[SW] Instalando Service Worker...');
  
  event.waitUntil(
    caches.open(STATIC_CACHE_NAME)
      .then((cache) => {
        console.log('[SW] Cacheando arquivos estáticos...');
        return cache.addAll(STATIC_FILES);
      })
      .then(() => {
        console.log('[SW] Service Worker instalado com sucesso');
        return self.skipWaiting();
      })
      .catch((error) => {
        console.error('[SW] Erro ao instalar Service Worker:', error);
      })
  );
});

// Ativação do Service Worker
self.addEventListener('activate', (event) => {
  console.log('[SW] Ativando Service Worker...');
  
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName !== STATIC_CACHE_NAME && cacheName !== DYNAMIC_CACHE_NAME) {
              console.log('[SW] Removendo cache antigo:', cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      })
      .then(() => {
        console.log('[SW] Service Worker ativado');
        return self.clients.claim();
      })
  );
});

// Interceptação de requisições
self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);
  
  // Ignorar requisições que não são HTTP/HTTPS
  if (!request.url.startsWith('http')) {
    return;
  }
  
  // Estratégia Network First para APIs
  if (NETWORK_FIRST_URLS.some(pattern => url.pathname.startsWith(pattern))) {
    event.respondWith(networkFirstStrategy(request));
    return;
  }
  
  // Estratégia Cache First para assets estáticos
  if (CACHE_FIRST_URLS.some(pattern => url.pathname.startsWith(pattern))) {
    event.respondWith(cacheFirstStrategy(request));
    return;
  }
  
  // Estratégia Stale While Revalidate para outras requisições
  event.respondWith(staleWhileRevalidateStrategy(request));
});

// Estratégia Network First
async function networkFirstStrategy(request) {
  try {
    const networkResponse = await fetch(request);
    
    // Cachear resposta bem-sucedida
    if (networkResponse.ok) {
      const cache = await caches.open(DYNAMIC_CACHE_NAME);
      cache.put(request, networkResponse.clone());
    }
    
    return networkResponse;
  } catch (error) {
    console.log('[SW] Rede indisponível, buscando no cache:', request.url);
    const cachedResponse = await caches.match(request);
    
    if (cachedResponse) {
      return cachedResponse;
    }
    
    // Retornar página offline se for uma navegação
    if (request.mode === 'navigate') {
      return caches.match('/ToolHub/');
    }
    
    throw error;
  }
}

// Estratégia Cache First
async function cacheFirstStrategy(request) {
  const cachedResponse = await caches.match(request);
  
  if (cachedResponse) {
    return cachedResponse;
  }
  
  try {
    const networkResponse = await fetch(request);
    
    if (networkResponse.ok) {
      const cache = await caches.open(STATIC_CACHE_NAME);
      cache.put(request, networkResponse.clone());
    }
    
    return networkResponse;
  } catch (error) {
    console.error('[SW] Erro ao buscar recurso:', request.url, error);
    throw error;
  }
}

// Estratégia Stale While Revalidate
async function staleWhileRevalidateStrategy(request) {
  const cache = await caches.open(DYNAMIC_CACHE_NAME);
  const cachedResponse = await cache.match(request);
  
  const fetchPromise = fetch(request).then((networkResponse) => {
    if (networkResponse.ok) {
      cache.put(request, networkResponse.clone());
    }
    return networkResponse;
  }).catch((error) => {
    console.log('[SW] Erro na rede:', error);
    return cachedResponse;
  });
  
  return cachedResponse || fetchPromise;
}

// Mensagens do Service Worker
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  
  if (event.data && event.data.type === 'GET_VERSION') {
    event.ports[0].postMessage({ version: CACHE_NAME });
  }
});

// Sincronização em background
self.addEventListener('sync', (event) => {
  if (event.tag === 'background-sync') {
    event.waitUntil(doBackgroundSync());
  }
});

async function doBackgroundSync() {
  console.log('[SW] Executando sincronização em background...');
  
  try {
    // Aqui você pode implementar lógica de sincronização
    // Por exemplo, enviar dados offline para o servidor
    console.log('[SW] Sincronização concluída');
  } catch (error) {
    console.error('[SW] Erro na sincronização:', error);
  }
}

// Notificações push
self.addEventListener('push', (event) => {
  if (event.data) {
    const data = event.data.json();
    const options = {
      body: data.body,
      icon: '/ToolHub/assets/images/icon-192x192.png',
      badge: '/ToolHub/assets/images/badge-72x72.png',
      vibrate: [100, 50, 100],
      data: {
        dateOfArrival: Date.now(),
        primaryKey: data.primaryKey || 1
      },
      actions: [
        {
          action: 'explore',
          title: 'Abrir ToolHub',
          icon: '/ToolHub/assets/images/action-explore.png'
        },
        {
          action: 'close',
          title: 'Fechar',
          icon: '/ToolHub/assets/images/action-close.png'
        }
      ]
    };
    
    event.waitUntil(
      self.registration.showNotification(data.title, options)
    );
  }
});

// Clique em notificação
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  
  if (event.action === 'explore') {
    event.waitUntil(
      clients.openWindow('/ToolHub/')
    );
  }
});

// Limpeza de cache periódica
self.addEventListener('periodicsync', (event) => {
  if (event.tag === 'cache-cleanup') {
    event.waitUntil(cleanupOldCaches());
  }
});

async function cleanupOldCaches() {
  const cacheNames = await caches.keys();
  const oldCaches = cacheNames.filter(name => 
    name !== STATIC_CACHE_NAME && name !== DYNAMIC_CACHE_NAME
  );
  
  await Promise.all(
    oldCaches.map(name => caches.delete(name))
  );
  
  console.log('[SW] Cache limpo');
}
