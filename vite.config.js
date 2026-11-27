
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: [
        'favicon.svg',
        'CineScope.png',
        'CineScope-192.png',
        'CineScope-512.png'
      ],
      manifest: {
        name: 'CineScope - Movie Discovery',
        short_name: 'CineScope',
        description: 'Discover movies, explore trending films and find your next favourite movie.',
        theme_color: '#08060d',
        background_color: '#08060d',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/',
        scope: '/',
        icons: [
          {
            src: '/CineScope-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any'
          },
          {
            src: '/CineScope-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any'
          }
        ]
      }
    })
  ]
})
