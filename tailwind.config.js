/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Fredoka', 'ui-rounded', 'system-ui', 'sans-serif'],
        display: ['"Lilita One"', 'Fredoka', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink:   '#2B2350',
        cream: '#FFF1C9',
        paper: '#FFFDF5',
        grass: '#5BD16B',
        sunny: '#FFD23F',
        bubble:'#FF6FB5',
        sky:   '#4FC3F7',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
    },
  },
  plugins: [],
}
