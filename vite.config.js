import { writeFileSync } from 'node:fs';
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

const healthcareRedirects = () => ({
  name: 'healthcare-redirects',
  apply: 'build',
  enforce: 'post',
  writeBundle({ dir }) {
    const destinations = {
      "": "/healthcare-it",
      "services": "/healthcare-it",
      "phia": "/healthcare-it",
      "medical": "/healthcare-it",
      "dental": "/healthcare-it",
      "about": "/about",
      "contact": "/contact",
      "clinic-builds": "/healthcare-it/clinic-builds"
    };
    for (const [slug, path] of Object.entries(destinations)) {
      const target = 'https://www.tervanatech.ca' + path;
      writeFileSync(resolve(dir, slug, 'index.html'), `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="canonical" href="${target}">
<meta http-equiv="refresh" content="0;url=${target}">
<title>Healthcare IT | Tervana Technologies</title>
<script>const destination=new URL("${target}");destination.search=location.search;destination.hash=location.hash;location.replace(destination.href);</script>
</head><body><p>This page has moved. <a href="${target}">Continue to Tervana Healthcare IT</a></p></body></html>`);
    }
  },
});

export default defineConfig({
  plugins: [react(), googleAnalytics(), structuredData(), healthcareRedirects()],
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
