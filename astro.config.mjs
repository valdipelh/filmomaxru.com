// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// filmomaxru.com — каталог фильмов и сериалов (миграция с filmomax.ru + playcinema.ru).
// Статический вывод + инлайн CSS для максимального PageSpeed (см. skills/astro-pagespeed.md).
export default defineConfig({
  site: 'https://filmomaxru.com',
  output: 'static',
  trailingSlash: 'always', // /2/, /movie/slug/ — как URL старого сайта, дружелюбно к nginx-статике

  integrations: [
    sitemap(),
  ],

  // Критично для Performance: весь CSS инлайнится в <head> → 0 render-blocking запросов
  build: {
    inlineStylesheets: 'always',
  },

  compressHTML: true,

  vite: {
    build: {
      cssMinify: 'lightningcss',
    },
  },

  // Мгновенные переходы по каталогу
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },
});
