/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{svelte,js,ts}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#F0F7F2',
          100: '#DCEDE2',
          200: '#BCDCC8',
          300: '#91C2A6',
          400: '#61A380',
          500: '#3F8564',
          600: '#2E6A4F',
          700: '#275540',
          800: '#224536',
          900: '#1D392E',
          950: '#0D2019',
        },
        secondary: {
          50: '#FAF8F3',
          100: '#F4F1E9',
          200: '#E8E3D8',
          300: '#D5CEC0',
          400: '#ABA497',
          500: '#837D71',
          600: '#666159',
          700: '#4B4A45',
          800: '#333531',
          900: '#20221F',
          950: '#121411',
        },
        accent: {
          50: '#FCF3F0',
          100: '#F8E3DC',
          200: '#F0C8BC',
          300: '#E3A392',
          400: '#D17A63',
          500: '#BD5A43',
          600: '#A64733',
          700: '#8B3B2C',
          800: '#713126',
          900: '#5C2A21',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"DM Serif Display"', 'Georgia', 'serif'],
      },
      maxWidth: {
        shell: '1320px',
      },
      boxShadow: {
        soft: '0 28px 80px -36px rgba(13, 32, 25, 0.4)',
        card: '0 20px 60px -34px rgba(13, 32, 25, 0.32)',
        pill: '0 20px 55px -18px rgba(8, 20, 15, 0.55)',
      },
    },
  },
  plugins: [],
};