import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/viajes-miguel-zananiri/',
  test: {
    environment: 'jsdom',
    environmentOptions: {
        jsdom: { url: 'http://localhost:5173/' }
    },
    setupFiles: ['./src/test/setup.js'],
    coverage: {
        provider: 'v8',
        include: ['src/**/*.{js,jsx}'],
        exclude: ['src/test/**', 'src/**/*.test.{js,jsx}'],
        reporter: ['text', 'html']
    }
}
})
