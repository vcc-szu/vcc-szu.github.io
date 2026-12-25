import {resolve} from 'node:path';
import {defineConfig} from 'vite';
import {researchDb} from './scripts/research-db.mjs';

export default defineConfig({
  base: './',
  plugins: [researchDb()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        search: resolve(import.meta.dirname, 'search.html')
      }
    }
  }
});
