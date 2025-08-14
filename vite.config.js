import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'


// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
base: '/melbernard-portfolio/',

})
// export default defineConfig({
//   plugins: [react(), tailwindcss()],
//   server: {
//     host: true,     // or use '0.0.0.0' to accept any host
//     port: 5173,     // or any port you want
//   }