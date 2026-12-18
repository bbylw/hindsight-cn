// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://hindsight.ndjp.net',
  trailingSlash: 'never',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
    icon({
      include: {
        // 只打包实际用到的图标，避免加载整套 Tabler 图标集
        tabler: [
          'alert-triangle',
          'apps',
          'arrow-left',
          'arrow-right',
          'arrow-up',
          'arrow-up-right',
          'assembly',
          'bolt',
          'brain',
          'brand-github',
          'brand-slack',
          'bulb',
          'chart-dots-3',
          'chart-histogram',
          'chevron-right',
          'cloud-check',
          'code-dots',
          'copy',
          'database-cog',
          'external-link',
          'file-code',
          'file-stack',
          'file-text',
          'info-circle',
          'language',
          'menu-2',
          'moon',
          'plug',
          'plug-connected',
          'settings-automation',
          'shield-lock',
          'star',
          'sun',
          'terminal-2',
          'tool',
          'x',
        ],
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    shikiConfig: {
      themes: {
        light: 'vitesse-light',
        dark: 'vitesse-dark',
      },
      defaultColor: false,
    },
  },
});
