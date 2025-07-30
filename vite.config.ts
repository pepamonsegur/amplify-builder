import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import configPlugin from './vite-plugin-config'
import { fileURLToPath } from 'url'
import { dirname, resolve } from 'path'
import fs from 'fs'

const site = process.env.SITE_NAME
const __dirname = dirname(fileURLToPath(import.meta.url))

// 👇 Ensure public_empty folder exists to prevent Vite from copying the full public/
const publicEmptyPath = resolve(__dirname, 'public_empty')
if (!fs.existsSync(publicEmptyPath)) {
  fs.mkdirSync(publicEmptyPath, { recursive: true })
}

export default defineConfig(({ command }) => {
  const isServe = command === 'serve'

  if (isServe) {
    return {
      base: './',
      plugins: [react(), configPlugin()],
      resolve: {
        alias: {
          '@': resolve(__dirname, 'src')
        }
      },
      define: {
        'process.env.SITE_NAME': JSON.stringify(site || 'all'),
        'process.env.NODE_ENV': JSON.stringify('development')
      },
      server: {
        port: 3000,
        open: true,
        fs: {
          allow: ['..']
        }
      }
    }
  } else {
    return {
      base: './',
      plugins: [react(), configPlugin()],
      resolve: {
        alias: {
          '@': resolve(__dirname, 'src')
        }
      },
      build: {
        outDir: site ? `dist/${site}` : 'dist',
        publicDir: false, // Completely disable public directory copying
        rollupOptions: {
          input: {
            main: resolve(__dirname, 'index.html')
          },
          output: {
            manualChunks: (id) => {
              if (id.includes('node_modules')) {
                if (id.includes('react') || id.includes('react-dom')) return 'vendor'
                if (id.includes('react-router-dom')) return 'router'
                return 'ui'
              }
              if (id.includes('festivals/') && !id.includes(`festivals/${site}`)) return null
            }
          }
        },
        sourcemap: false,
        minify: true,
        target: 'es2015'
      },
      define: {
        'process.env.SITE_NAME': JSON.stringify(site),
        'process.env.NODE_ENV': JSON.stringify('production')
      }
    }
  }
})