import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base so the built site works from a sub-path (GitHub Pages)
// as well as a domain root (Vercel/Netlify/custom domain).
export default defineConfig({
  plugins: [react()],
  base: './',
});
