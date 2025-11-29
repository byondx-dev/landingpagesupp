/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}',
  ],
  theme: {
    container: {
      center: true,
      padding: '1.5rem',
    },
    extend: {
      colors: {
        brand: {
          50: '#f4f7fb',
          100: '#e6eef8',
          200: '#cdddf2',
          300: '#a7c5e9',
          400: '#7ea7dd',
          500: '#4e7fcf',
          600: '#335fb3',
          700: '#2a4d8d',
          800: '#243f71',
          900: '#1f355e',
        },
        accent: '#f3f7ff',
        ink: '#0f172a',
      },
      fontFamily: {
        sans: ['"Manrope"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 20px 60px -30px rgba(15, 23, 42, 0.25)',
        soft: '0 10px 30px -20px rgba(15, 23, 42, 0.12)',
      },
    },
  },
  plugins: [],
};
