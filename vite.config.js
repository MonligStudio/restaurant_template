import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // GitHub Pages gibi alt klasörde yayın için: BASE_PATH=/repo-adi/ npm run build
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
  server: { port: 5175, open: false },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        menu: resolve(__dirname, 'menu/index.html'),
      },
    },
  },
})
