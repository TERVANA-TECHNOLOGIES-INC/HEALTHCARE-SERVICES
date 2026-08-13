import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { relative, resolve } from 'path';
import { schemaForPage } from './structured-data.js';

const googleAnalytics = () => ({
  name: 'google-analytics',
  transformIndexHtml: {
    order: 'pre',
    handler() {
      return [
        {
          tag: 'script',
          attrs: {
            async: true,
            src: 'https://www.googletagmanager.com/gtag/js?id=G-VRS1VPWYH6',
          },
          injectTo: 'head',
        },
        {
          tag: 'script',
          children: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-VRS1VPWYH6');`,
          injectTo: 'head',
        },
      ];
    },
  },
});

const structuredData = () => ({
  name: 'structured-data',
  transformIndexHtml: {
    order: 'pre',
    handler(_html, context) {
      const pageKey = relative(process.cwd(), context.filename).replace(/\\/g, '/');
      return [{
        tag: 'script',
        attrs: { type: 'application/ld+json' },
        children: JSON.stringify(schemaForPage(pageKey)),
        injectTo: 'head',
      }];
    },
  },
});

export default defineConfig({
  plugins: [react(), googleAnalytics(), structuredData()],
  build: {
    rollupOptions: {
      input: {
        home: resolve(process.cwd(), 'index.html'),
        services: resolve(process.cwd(), 'services/index.html'),
        clinicBuilds: resolve(process.cwd(), 'clinic-builds/index.html'),
        phia: resolve(process.cwd(), 'phia/index.html'),
        medical: resolve(process.cwd(), 'medical/index.html'),
        dental: resolve(process.cwd(), 'dental/index.html'),
        about: resolve(process.cwd(), 'about/index.html'),
        contact: resolve(process.cwd(), 'contact/index.html'),
      },
    },
  },
});
