const CACHE_NAME = 'bible-v1';
const ASSETS = [
    './',
    './index.html',
    './data.js',
    './manifest.json',
    './favicon.svg',
    './icon.png',
    'https://fonts.googleapis.com/css2?family=Noto+Serif+Georgian:wght@400;700&family=Outfit:wght@300;400;600&display=swap'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
    );
});

self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((response) => {
            return response || fetch(event.request);
        })
    );
});
