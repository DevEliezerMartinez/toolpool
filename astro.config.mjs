// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import icon from 'astro-icon';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Dominio de producción: lo usan el canonical, las etiquetas Open Graph y el sitemap
  site: 'https://toolpool.mx',
  integrations: [
    // Iconos: <Icon name="lucide:..." /> para interfaz y <Icon name="simple-icons:..." /> para marcas.
    // Se insertan como SVG al compilar; solo viajan los que se usan.
    icon(),
    // Genera sitemap-index.xml al compilar. /gracias queda fuera (es noindex).
    sitemap({ filter: (page) => !page.includes('/gracias') }),
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});
