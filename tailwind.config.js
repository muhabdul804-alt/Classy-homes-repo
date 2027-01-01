/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          red: { DEFAULT: '#E52B32', dark: '#C41E24', soft: '#FCEBEC' },
          green: { DEFAULT: '#078B5A', dark: '#056B45', soft: '#E4F3ED' },
          blue: { DEFAULT: '#315B85', dark: '#25446A', soft: '#E9EFF5' },
          charcoal: '#202124',
        },
        ivory: '#F7F5F0',
        ink: { DEFAULT: '#202124', soft: '#4A4A4D', mute: '#6B6B6B' },
        line: '#E5E5E5',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // tabular figures for prices
        'tab': ['1rem', { lineHeight: '1.5', letterSpacing: '0' }],
      },
      maxWidth: {
        'content': '72rem',
      },
    },
  },
  plugins: [],
};
