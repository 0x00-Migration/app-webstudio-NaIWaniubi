import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import acde from './acde.vite.ts'

// https://vite.dev/config/
export default defineConfig({
  plugins: [acde(), vue()],
})
