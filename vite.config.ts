import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
  build: {
    target: 'esnext',
    rollupOptions: {
      output: {
        manualChunks: (id: string) => {
          if (id.includes('three') || id.includes('three-stdlib')) return 'three'
          if (id.includes('@react-three')) return 'r3f'
          if (id.includes('gsap')) return 'gsap'
          if (id.includes('react-dom') || id.includes('react/')) return 'vendor'
        },
      },
    },
  },
})
