import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'url'
import { dirname, resolve } from 'path'

const site = process.env.SITE_NAME
const lang = process.env.SITE_LANGUAGE
const __dirname = dirname(fileURLToPath(import.meta.url))

export default defineConfig(({ command }) => {
  const isServe = command === 'serve'
  
  if (isServe) {
    return {
      plugins: [react()],
      define: {
        'process.env.SITE_NAME': JSON.stringify('all'),
        'process.env.SITE_LANGUAGE': JSON.stringify('all'),
        'process.env.NODE_ENV': JSON.stringify('development')
      },
      server: {
        port: 3000,
        open: true
      }
    }
  } else {
    return {
      plugins: [react()],
      build: {
        outDir: site && lang ? `dist/${site}/${lang}` : 'dist',
        rollupOptions: {
          input: {
            main: resolve(__dirname, 'index.html')
          },
          output: {
            manualChunks: {
              vendor: ['react', 'react-dom'],
              router: ['react-router-dom'],
              ui: ['lucide-react', '@radix-ui/react-accordion']
            }
          }
        },
        sourcemap: false,
        minify: 'terser',
        target: 'es2015'
      },
      define: {
        'process.env.SITE_NAME': JSON.stringify(site),
        'process.env.SITE_LANGUAGE': JSON.stringify(lang),
        'process.env.NODE_ENV': JSON.stringify('production')
      }
    }
  }
})
