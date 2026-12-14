import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react')) return 'vendor-react'
          if (id.includes('node_modules/lucide-react')) return 'vendor-icons'
          if (id.includes('/data/verified/')) return 'data-verified'
          if (
            id.includes('/data/cities/extra/fukuoka') ||
            id.includes('/data/cities/extra/tokyo') ||
            id.includes('/data/cities/extra/osaka')
          ) {
            return 'data-tier1'
          }
          if (
            id.includes('/data/cities/extra/sapporo') ||
            id.includes('/data/cities/extra/nagoya') ||
            id.includes('/data/cities/extra/okinawa')
          ) {
            return 'data-major'
          }
          if (id.includes('/data/cities/extra/')) {
            return 'data-regional'
          }
          return undefined
        },
      },
    },
  },
})
