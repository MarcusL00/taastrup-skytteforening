import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
// https://astro.build/config
// GitHub Pages: sitet ligger på https://marcusl00.github.io/taastrup-skytteforening/
// Flyttes det til eget domæne, så fjern `base` og sæt `site` til domænet.
export default defineConfig({
  site: 'https://marcusl00.github.io',
  base: '/taastrup-skytteforening',
  integrations: [react()]
});
