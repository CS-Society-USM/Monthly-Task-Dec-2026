// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Cloudflare serves the site at "/". GitHub Pages serves it in a folder,
  // so its deployment file sets BASE_PATH to that folder's name.
  base: process.env.BASE_PATH || '/',
});
