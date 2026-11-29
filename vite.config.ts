import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// برای GitHub Pages: مقدار VITE_BASE را برابر /DAYFLOW/ (نام مخزن) قرار دهید.
export default defineConfig({
  base: process.env.VITE_BASE ?? '/',
  plugins: [react()],
  test: { environment: 'node' },
})
