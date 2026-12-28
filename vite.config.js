import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base, so the build works on GitHub Pages or any sub-folder.
export default defineConfig({
  base: './',
  plugins: [react()],
  server: { port: 3001 },
})
