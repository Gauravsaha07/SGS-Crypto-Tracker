import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
})



// https://api.coingecko.com/api/v3/search/trending
// https://api.coingecko.com/api/v3/search?query=${searchTerm}
// https://api.coingecko.com/api/v3/coins/${id}