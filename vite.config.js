import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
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
