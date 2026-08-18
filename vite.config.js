import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/trehus/',
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'index.html'),
        cabins: resolve(__dirname, 'cabins.html'),
        seasons: resolve(__dirname, 'seasons.html'),
        contact: resolve(__dirname, 'contact.html'),
      },
    },
  },
})
