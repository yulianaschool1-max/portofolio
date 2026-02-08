import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { fileURLToPath } from 'url'

// Standar ES Modules untuk mendapatkan path folder
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Menghubungkan simbol "@" langsung ke folder "src"
      "@": path.resolve(__dirname, "./src"),
    },
    // Biar kamu nggak perlu ketik .jsx atau .js di akhir setiap import
    extensions: ['.mjs', '.js', '.mts', '.ts', '.jsx', '.tsx', '.json']
  },
  server: {
    port: 3000,
  }
})