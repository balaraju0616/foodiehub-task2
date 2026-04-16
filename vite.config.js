import { defineConfig } from 'vite'

export default defineConfig({
  root: 'src/templates',
  build: {
    outDir: '../../dist',
    emptyOutDir: true
  }
})