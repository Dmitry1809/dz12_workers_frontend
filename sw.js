import { precacheAndRoute } from 'workbox-precaching';

// Сюда Webpack автоматически внедрит список картинок, стилей и скриптов
precacheAndRoute(self.__WB_MANIFEST || []);

self.addEventListener('install', () => {
  self.skipWaiting();
});
