// Service Worker do MeuAuto.
// Cacheia SOMENTE os arquivos do app (lista fixa). Dados e anexos ficam no IndexedDB, nunca aqui.
// Ao publicar uma versão nova, aumente CACHE_VERSION (gerado por scripts/build-enxuto.mjs).
const CACHE_VERSION = '0.8.5';
const CACHE = `meuauto-${CACHE_VERSION}`;

const APP_FILES = ["./","./index.html","./manifest.webmanifest","./app.js","./chart.umd.js","./icon-192.png","./icon-512.png","./maskable-512.png"];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(c => c.addAll(APP_FILES)));
  // Não chama skipWaiting aqui: a página pergunta ao usuário antes de trocar de versão.
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('meuauto-') && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  if (event.data?.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      return (await cache.match('./index.html')) || fetch(req).catch(async () => new Response("<!DOCTYPE html><html lang=\"pt-BR\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>MeuAuto, sem conexão</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;font:16px/1.5 system-ui,sans-serif;background:#23262c;color:#fff;text-align:center;padding:24px}a{color:#fff;font-weight:600}</style></head><body><main><h1>Sem conexão</h1><p>O MeuAuto ainda não foi guardado neste aparelho. Abra o app uma vez com internet; depois ele funciona offline.</p><p><a href=\"./\">Tentar de novo</a></p></main></body></html>", { headers: { 'Content-Type': 'text/html; charset=utf-8' } }));
    })());
    return;
  }

  // Arquivos do app: cache primeiro. Outros pedidos vão à rede e não são guardados.
  event.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req)));
});
