import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';
import seoPlugin from './build/seoPlugin.js';

// Sitenin yayındaki adresi. Kendi alan adınızı bağlarsanız burayı güncelleyin.
const siteUrl = 'https://tahaha.github.io/yapyapmatbaa/';

/**
 * Geliştirme sunucusu için SPA fallback middleware.
 * /urunler/[herhangi-slug]/ isteklerini index.html ile karşılar.
 * Bu sayede admin'den eklenen yeni ürünler geliştirme ortamında da önizlenebilir.
 */
const spaFallbackPlugin = {
  name: 'spa-fallback',
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      // /urunler/[slug]/ formatındaki istekler için index.html sun
      // (sadece dosya uzantısı olmayanlar — JS, CSS, resim vs. hariç)
      if (/\/urunler\/[^./]+\/?(\?.*)?$/.test(req.url)) {
        req.url = '/index.html';
      }
      next();
    });
  },
};

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), spaFallbackPlugin, seoPlugin({ siteUrl })],
  build: {
    rollupOptions: {
      input: {
        // Ana sayfa
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        // Admin paneli
        admin: fileURLToPath(new URL('./admin/index.html', import.meta.url)),
        // Gizlilik ve KVKK sayfası
        kvkk: fileURLToPath(new URL('./kvkk/index.html', import.meta.url)),
        // Ürünler listesi
        products: fileURLToPath(new URL('./urunler/index.html', import.meta.url)),
        // Ürün detay sayfaları build/seoPlugin.js tarafından üretilir
      },
    },
  },
});
