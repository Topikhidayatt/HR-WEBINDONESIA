import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'

export default defineConfig({
  define: {
    'process.env': {}
  },
  server: {
    host: '0.0.0.0',
    port: 5174, // Optional: specify the port explicitly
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
