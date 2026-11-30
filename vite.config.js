import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const pages = ['index.html', 'tours/index.html', 'fleet/index.html', 'about/index.html', 'contact/index.html']

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: pages.map((page) => resolve(import.meta.dirname, page)),
    },
  },
})
