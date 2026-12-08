import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Relative paths: the site also works under https://blacg13.github.io/blagasse_portfolio/ (GitHub Pages).
  base: './',
})
