// Всё приложение хранится на iPad и открывается без интернета.
importScripts('cards.js');

const CACHE = 'tarot-v1'; // увеличить, если меняются картинки
const SHELL = ['./', 'styles.css', 'app.js', 'cards.js', 'manifest.webmanifest', 'img/icon-180.png'];
const IMAGES = CARDS.flatMap(({ id }) => [`img/thumb/${id}.webp`, `img/full/${id}.webp`]);

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll([...SHELL, ...IMAGES])).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((key) => key.startsWith('tarot-') && key !== CACHE).map((key) => caches.delete(key))))
    .then(() => self.clients.claim()));
});

// Ответ сразу из кэша. Тексты и код обновляются в фоне и видны при следующем запуске.
self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  const refresh = async () => {
    const response = await fetch(request, { cache: 'no-cache' });
    if (response.ok) await (await caches.open(CACHE)).put(request, response.clone());
    return response;
  };
  const cached = caches.match(request, { ignoreSearch: true });
  event.respondWith(cached.then((hit) => hit || refresh()));
  if (!request.url.includes('/img/')) event.waitUntil(cached.then((hit) => hit && refresh().catch(() => {})));
});
