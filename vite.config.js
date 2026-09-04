import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // The Spline 3D runtime ships as several large lazy-loaded chunks by design.
    chunkSizeWarningLimit: 1100,
  },
})
