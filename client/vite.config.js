import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
  build: {
    chunkSizeWarningLimit: 800,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'three-core',
              test: /[\\/]node_modules[\\/]three[\\/]/,
              priority: 35,
            },
            {
              name: 'r3f-vendor',
              test: /[\\/]node_modules[\\/](@react-three|three-stdlib)/,
              priority: 30,
            },
            {
              name: 'animation-vendor',
              test: /[\\/]node_modules[\\/](gsap|@gsap|lenis|motion)/,
              priority: 25,
            },
            {
              name: 'ui-vendor',
              test: /[\\/]node_modules[\\/](@radix-ui|lucide-react|clsx|tailwind-merge|axios)/,
              priority: 20,
            },
            {
              name: 'react-vendor',
              test: /[\\/]node_modules[\\/](react|react-dom|react-router|@reduxjs|react-redux)/,
              priority: 15,
            },
          ],
        },
      },
    },
  },
})
