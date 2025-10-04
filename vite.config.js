import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // Temporarily disabled PWA plugin
    // VitePWA({
    //   registerType: 'autoUpdate',
    //   manifest: {
    //     name: 'DoomBlock - Stop Doomscrolling',
    //     short_name: 'DoomBlock',
    //     description: 'Break free from endless scrolling and stay focused',
    //     theme_color: '#3B82F6',
    //     background_color: '#F9FAFB',
    //     display: 'standalone',
    //     orientation: 'portrait',
    //     scope: '/',
    //     start_url: '/'
    //   }
    // })
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          router: ['react-router-dom'],
          charts: ['recharts'],
          icons: ['lucide-react']
        }
      }
    }
  }
})
