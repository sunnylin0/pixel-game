import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/pixel-game/', // 設定 GitHub Pages 的 Repo 名稱，避免 404
})
