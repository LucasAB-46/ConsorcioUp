// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap'; // Importamos la integración

// https://astro.build/config
export default defineConfig({
  // Agregamos tu URL real aquí
  site: 'https://consorcio-up-w5am.vercel.app', 

  integrations: [
    react(), 
    sitemap() // Agregamos el sitemap a las integraciones
  ],

  vite: {
    plugins: [tailwindcss()]
  }
});