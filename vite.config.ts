import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  // No PostCSS in this project: an inline (empty) config stops Vite from picking up a postcss.config.js in a parent folder.
  css: { postcss: {} },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
      workbox: { globPatterns: ['**/*.{js,css,html,svg,png,woff,woff2,webmanifest}'], navigateFallback: '/index.html', maximumFileSizeToCacheInBytes: 4 * 1024 * 1024 },
      manifest: {
        name: 'Wireless: Chapters 1–3, interactive',
        short_name: 'Wireless',
        description: 'Chapters 1–3 of Wireless Communication and Mobile Computing, taught from zero, with a mock mid exam. Works offline.',
        theme_color: '#f4ebe0',
        background_color: '#f4ebe0',
        display: 'standalone',
        start_url: '/',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
    }),
  ],
})
