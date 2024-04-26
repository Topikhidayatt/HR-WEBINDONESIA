import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'

export default defineConfig({
  define: {
    'process.env': {}
  },
  plugins: [react(), svgr()],
  resolve: {
    alias: {
      "@src": "/src",
      "@components": "/src/components",
      "@images": "/src/images",
      "@layout": "/src/layout",
      "@store": "/src/store",
      "@utils": "/src/utils",
    },
  },
})
