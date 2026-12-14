import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    // Three.js va en su propio chunk, cargado de forma diferida.
    chunkSizeWarningLimit: 1200,
  },
})
