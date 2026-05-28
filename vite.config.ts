import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  assetsInclude: ['**/*.mov', '**/*.mp4', '**/*.png', '**/*.jpg', '**/*.jpeg'],
  server: {
    static: {
      directory: path.resolve(__dirname, './assets'),
      serveStaticOptions: {
        extensions: ['mp4', 'mov', 'png'],
      },
    },
  },
})
