import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: '/',
  plugins: [react(), VitePWA({
    strategies: 'generateSW', filename: 'sw.js', registerType: 'autoUpdate', injectRegister: false,
    manifest: { name: '3adat — Personal Habit Tracker', short_name: '3adat', description: 'A private, offline-first personal habit tracker', start_url: '/', scope: '/', display: 'standalone', theme_color: '#356859', background_color: '#f5f7f5', icons: [
      { src: '/pwa-192.svg', sizes: '192x192', type: 'image/svg+xml', purpose: 'any maskable' },
      { src: '/pwa-512.svg', sizes: '512x512', type: 'image/svg+xml', purpose: 'any maskable' },
    ] },
    workbox: {
      globPatterns: ['**/*.{html,js,css,svg,png,webmanifest}'], navigateFallback: '/index.html',
      navigateFallbackDenylist: [/^\/assets\//, /^\/sw\.js$/, /^\/workbox-.*\.js$/], cleanupOutdatedCaches: true, clientsClaim: true, skipWaiting: true,
      runtimeCaching: [{ urlPattern: /^https:\/\/fonts\.(?:googleapis|gstatic)\.com\/.*/i, handler: 'CacheFirst', options: { cacheName: 'google-fonts', expiration: { maxEntries: 8, maxAgeSeconds: 31536000 } } }],
    },
  })],
});
