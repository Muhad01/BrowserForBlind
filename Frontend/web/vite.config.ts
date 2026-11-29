import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // three.js lives in its own lazily-loaded chunk.
  build: { chunkSizeWarningLimit: 1100 },
})
