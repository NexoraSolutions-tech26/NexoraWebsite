import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { seoPlugin } from './scripts/seoPlugin.js'

export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? '/NexoraWebsite/' : './',
  plugins: [react(), tailwindcss(), seoPlugin()],
})
