import { defineConfig } from 'vite';
import { researchDb } from './scripts/research-db.mjs';

export default defineConfig({ base: './', plugins: [researchDb()] });
