import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    // Uncomment the line below if your GitHub repository name is 'test-dashboard'.
    base: '/test-dashboard/',
})