import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const staticAssets = [
  "/assets/studio-mark.svg",
  "/assets/favicon.svg",
  "/assets/apple-touch-icon.png",
  "/assets/app-icon-192.png",
  "/assets/app-icon-512.png",
  "/manifest.webmanifest",
  "/assets/at-icon.svg",
  "/assets/at-activities.webp",
  "/assets/at-settings.webp",
  "/assets/at-chat.webp",
  "/assets/il-icon.svg",
  "/assets/il-projects.png",
  "/assets/il-experiments.png",
  "/assets/il-preview.png",
  "/assets/il-components.png",
  "/assets/oneacc-icon.svg",
  "/assets/oneacc-overview.png",
  "/assets/localhost-manager-icon.png",
  "/assets/localhost-manager.webp"
];

function studioPwa(): Plugin {
  return {
    name: 'studio-pwa',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const buildAssets = Object.keys(bundle).filter(name => /\.(?:js|css)$/.test(name)).map(name => '/' + name);
      const precache = ['/', ...buildAssets, ...staticAssets];
      const version = 'one4sv-studio-pwa-20261129-1-' + buildAssets.join('|');
      const source = [
        'const CACHE = ' + JSON.stringify(version) + ';',
        'const PREFIX = "one4sv-studio-pwa-";',
        'const ASSETS = ' + JSON.stringify(precache) + ';',
        'const BUILD = ' + JSON.stringify(buildAssets) + ';',
        'self.addEventListener("install", event => { event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS.map(url => new Request(url, {cache:"reload"}))))); });',
        'self.addEventListener("activate", event => { event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim())); });',
        'self.addEventListener("fetch", event => {',
        '  const url = new URL(event.request.url);',
        '  if (event.request.method !== "GET" || url.origin !== self.location.origin || url.pathname === "/sw.js") return;',
        '  if (event.request.mode === "navigate") { event.respondWith(fetch(event.request).catch(() => caches.open(CACHE).then(cache => cache.match("/")))); return; }',
        '  if (BUILD.includes(url.pathname)) { event.respondWith(caches.open(CACHE).then(cache => cache.match(url.pathname)).then(hit => hit || fetch(event.request))); return; }',
        '  if (ASSETS.includes(url.pathname)) { event.respondWith(fetch(event.request).catch(() => caches.open(CACHE).then(cache => cache.match(url.pathname)))); }',
        '});',
      ].join('\n');
      this.emitFile({ type: 'asset', fileName: 'sw.js', source });
    },
  };
}

export default defineConfig({
  plugins: [react(), studioPwa()],
});
