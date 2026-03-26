import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    https: false,
    cors: true,
    host: true,
    port: 5174,
    open: true
  }
})
// trigger restart
