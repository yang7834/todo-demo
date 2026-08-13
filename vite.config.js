import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite 配置：告诉它这是 React 项目
export default defineConfig({
  plugins: [react()],
})
