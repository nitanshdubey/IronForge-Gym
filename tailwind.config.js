/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
    theme: {
      extend: {
        colors: {
          brand: {
            orange: '#FF6B00',
            red: '#CC0000',
            gray: '#2A2A2A',
            dark: '#050505',
          },
        },
        fontFamily: {
          heading: ['"Bebas Neue"', 'cursive'],
          body: ['Inter', 'sans-serif'],
        },
        animation: {
          'fade-up': 'fadeUp 0.7s ease forwards',
          'fade-in': 'fadeIn 0.7s ease forwards',
          'counter': 'counter 2s ease forwards',
        },
        keyframes: {
          fadeUp: {
            '0%': { opacity: '0', transform: 'translateY(40px)' },
            '100%': { opacity: '1', transform: 'translateY(0)' },
          },
          fadeIn: {
            '0%': { opacity: '0' },
            '100%': { opacity: '1' },
          },
        },
      },
    },
    plugins: [],
  };