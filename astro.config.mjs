// @ts-check
import preact from '@astrojs/preact';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, fontProviders } from 'astro/config';

// Solo el alfabeto latino: el resto de los ficheros de cada fuente no se usa en español
/** @type {(pkg: string, file: string) => [string]} */
const latin = (pkg, file) => [`./node_modules/${pkg}/files/${file}.woff2`];

// https://astro.build/config
export default defineConfig({
  site: 'https://socios-cafe.vercel.app',
  // El modo por defecto se come los espacios entre texto y enlaces partidos en varias líneas.
  compressHTML: true,
  integrations: [preact(), sitemap({ filter: (page) => !page.endsWith('/carrito/') })],
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Sansita',
      cssVariable: '--font-sansita',
      fallbacks: ['Georgia', 'serif'],
      options: {
        variants: [
          {
            src: latin('@fontsource/sansita', 'sansita-latin-900-italic'),
            weight: 900,
            style: 'italic',
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Montserrat',
      cssVariable: '--font-montserrat',
      fallbacks: ['Arial', 'sans-serif'],
      options: {
        variants: [
          {
            src: latin('@fontsource-variable/montserrat', 'montserrat-latin-wght-normal'),
            weight: '100 900',
            style: 'normal',
          },
        ],
      },
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
