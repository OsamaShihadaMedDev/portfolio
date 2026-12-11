// @ts-check
import { defineConfig } from 'astro/config';

// Hosted on Vercel at the site root.
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://osama-shihada.vercel.app',
  base: process.env.BASE_PATH ?? '/',
  trailingSlash: 'always',
});
