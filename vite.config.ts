import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Use relative base paths so static assets and public/media/* resolve on GitHub Pages and subpath hosts.
export default defineConfig({
  base: './',
  devtools: {
    apply: 'serve',
  },
  plugins: [react()],
})
