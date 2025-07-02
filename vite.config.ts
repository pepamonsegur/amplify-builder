import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// Get the SITE_NAME and LANG env vars
const siteName = process.env.SITE_NAME;
const lang = process.env.LANG;

if (!siteName) {
  throw new Error('Missing SITE_NAME env variable. Please run with e.g. SITE_NAME=hospitality');
}

if (!lang) {
  throw new Error('Missing LANG env variable. Please run with e.g. LANG=en');
}

export default defineConfig({
  plugins: [react()],
  root: path.resolve(__dirname, `src/${siteName}/${lang}`),
  build: {
    outDir: path.resolve(__dirname, `dist/${siteName}`),
    emptyOutDir: true,
  },
});