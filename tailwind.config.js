/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          "'SF Pro Display'",
          "'SF Pro Text'",
          'system-ui',
          "'Helvetica Neue'",
          'Arial',
          'sans-serif',
        ],
      },
      colors: {
        apple: {
          green:  '#30D158',
          yellow: '#FFD60A',
          red:    '#FF453A',
          blue:   '#0A84FF',
          purple: '#BF5AF2',
          orange: '#FF9F0A',
          teal:   '#5AC8FA',
          pink:   '#FF375F',
        },
        surface: {
          1: '#0A0A0A',
          2: '#111111',
          3: '#1C1C1E',
          4: '#2C2C2E',
          5: '#3A3A3C',
        },
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        'glow-green':  '0 0 40px 0 rgba(48,209,88,0.25)',
        'glow-yellow': '0 0 40px 0 rgba(255,214,10,0.25)',
        'glow-red':    '0 0 40px 0 rgba(255,69,58,0.25)',
        'glow-blue':   '0 0 40px 0 rgba(10,132,255,0.25)',
      },
    },
  },
  plugins: [],
}
