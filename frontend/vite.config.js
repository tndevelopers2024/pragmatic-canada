import fs from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

function dualDistPlugin() {
  return {
    name: 'dual-dist-output',
    closeBundle() {
      const src = path.resolve(import.meta.dirname, 'dist')
      const dest = path.resolve(import.meta.dirname, '../dist')
      fs.cpSync(src, dest, { recursive: true })
    }
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, import.meta.dirname, '')
  const proxy = {
    '/api': {
      target: env.BACKEND_URL || 'http://127.0.0.1:4000',
      // Preserve the browser-facing Host for the backend's origin checks.
      changeOrigin: false
    }
  }
  return {
    plugins: [react(), dualDistPlugin()],
    server: { host: '127.0.0.1', port: 5174, strictPort: true, proxy },
    preview: { proxy }
  }
})
