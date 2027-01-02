import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  integrations: [tailwind()],
  redirects: {
    '/lessons/per-cantare': '/lessons/per-pregare',
    '/lessons/per-cantare/1': '/lessons/per-pregare/1',
    '/lessons/per-cantare/2': '/lessons/per-pregare/2',
    '/lessons/per-cantare/3': '/lessons/per-pregare/3',
  },
});
