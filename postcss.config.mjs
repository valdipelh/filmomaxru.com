// Tailwind v4 через PostCSS — в Astro 6 плагин @tailwindcss/vite падает
// на rolldown-vite (skills/astro-pagespeed.md)
export default {
  plugins: {
    '@tailwindcss/postcss': {},
  },
};
