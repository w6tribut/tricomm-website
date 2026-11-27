import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.tricomm.ch',
  trailingSlash: 'never',
  build: { format: 'file' },
});
