import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'


// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // any request to /api/* is forwarded to http://localhost:3001/api/*
      "/api": {
        target: "http://localhost:3001",
        changeOrigin: true,
      }
    },
  },
})
