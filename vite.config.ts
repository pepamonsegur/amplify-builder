import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import configPlugin from './vite-plugin-config'
import { fileURLToPath } from 'url'
import { dirname, resolve } from 'path'

const site = process.env.SITE_NAME
const __dirname = dirname(fileURLToPath(import.meta.url))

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
      },
      // Development optimizations
      optimizeDeps: {
        include: ['react', 'react-dom', 'react-router-dom']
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
        // Build optimizations for better velocity
        target: 'es2015',
        minify: 'terser',
        terserOptions: {
          compress: {
            drop_console: true,
            drop_debugger: true
          }
        },
        rollupOptions: {
          input: {
            main: resolve(__dirname, 'index.html')
          },
          output: {
            // Better chunking strategy for faster loading
            manualChunks: (id) => {
              if (id.includes('node_modules')) {
                if (id.includes('react') || id.includes('react-dom')) return 'vendor-react'
                if (id.includes('react-router-dom')) return 'vendor-router'
                if (id.includes('swiper')) return 'vendor-swiper'
                if (id.includes('leaflet')) return 'vendor-map'
                if (id.includes('lucide-react')) return 'vendor-icons'
                return 'vendor-other'
              }
              // Exclude unused festival code
              if (id.includes('festivals/') && !id.includes(`festivals/${site}`)) return null
            },
            // Optimize chunk sizes
            chunkFileNames: 'assets/[name]-[hash].js',
            entryFileNames: 'assets/[name]-[hash].js',
            assetFileNames: 'assets/[name]-[hash].[ext]'
          }
        },
        sourcemap: false,
        // Enable build caching
        reportCompressedSize: false,
        chunkSizeWarningLimit: 1000
      },
      define: {
        'process.env.SITE_NAME': JSON.stringify(site),
        'process.env.NODE_ENV': JSON.stringify('production')
      }
    }
  }
})