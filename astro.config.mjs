import { defineConfig } from 'astro/config';

export default defineConfig({
  markdown: { shikiConfig: { theme: 'github-light' } },
  site: 'https://warriorthegreat.github.io',
  devToolbar: { enabled: false },
});
