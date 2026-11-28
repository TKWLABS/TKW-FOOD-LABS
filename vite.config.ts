import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'fix-src-image-paths',
      transformIndexHtml(html) {
        return html;
      },
      transform(code) {
        return code.replaceAll('/src/assets/images/', '/images/');
      },
    },
  ],
});
