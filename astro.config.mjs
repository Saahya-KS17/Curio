import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { fileURLToPath } from 'node:url';
import { features } from './src/config/features.ts';

const at = (p) => fileURLToPath(new URL(p, import.meta.url));

// When you get a domain, put it in `site` (helps SEO / social previews / the sitemap).
export default defineConfig({
  site: 'https://curio-placeholder.example',
  devToolbar: { enabled: false },
  integrations: [sitemap({ filter: (page) => !page.includes('/admin') && !page.includes('/work/print') })],
  build: { inlineStylesheets: 'auto' },
  vite: {
    // Compile-time switch: with features.shop false the shop script is removed from the bundle entirely.
    define: { __SHOP__: JSON.stringify(features.shop) },
    // Dormant shop components: while the flag is false these names point at an empty stand-in, so none of the shop reaches the build.
    resolve: {
      alias: {
        '@shop/ui': features.shop ? at('./src/features/shop/ShopUI.astro') : at('./src/features/off.astro'),
        '@shop/buy': features.shop ? at('./src/features/shop/BuyBlock.astro') : at('./src/features/off.astro'),
      },
    },
    build: {
      // Never inline scripts/assets as data: URIs, so the strict Content-Security-Policy can stay strict.
      assetsInlineLimit: 0,
    },
  },
});
