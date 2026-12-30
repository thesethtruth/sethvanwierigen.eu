// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

import svelte from '@astrojs/svelte';

import tailwindcss from '@tailwindcss/vite';

import { theme } from './src/lib/theme';

// https://astro.build/config
export default defineConfig({
  site: 'https://sethvanwieringen.eu',
  redirects: {
    '/projects': '/about/#projects',
  },
  markdown: {
    shikiConfig: { theme: theme === 'light' ? 'github-light-high-contrast' : 'github-dark' },
  },
  integrations: [mdx(), sitemap(), svelte()],

  vite: {
    plugins: [tailwindcss()],
  },
});