/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'quark-bg': '#020617'
      },
      fontFamily: {
        sans: [
          'system-ui',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'sans-serif'
        ]
      },
      backgroundImage: {
        'accent-gradient': 'linear-gradient(90deg, #38bdf8, #22c55e, #8b5cf6)'
      }
    }
  },
  plugins: []
};
