import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: './', // Fixes the blank white screen on GitHub Pages by making asset paths relative
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          gsap: ['gsap'],
          lenis: ['lenis'],
          framer: ['framer-motion'],
          three: ['three', '@react-three/fiber', '@react-three/drei'],
        }
      }
    },
    chunkSizeWarningLimit: 600,
    minify: 'terser',
    cssCodeSplit: true,
  },
  optimizeDeps: {
    include: ['gsap', 'gsap/ScrollTrigger']
  }
})
