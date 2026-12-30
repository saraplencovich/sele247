// Service worker mínimo: hace que la app se pueda instalar. Siempre busca la versión nueva en internet.
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>self.clients.claim());
self.addEventListener('fetch',e=>{});
