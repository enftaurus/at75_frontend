/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Cinzel', 'serif'],
        body: ['Barlow Condensed', 'sans-serif'],
      },
      colors: {
        ember: '#dc2626',
        onyx: '#09090b',
        regalia: '#fbbf24',
      },
      backgroundImage: {
        app: 'linear-gradient(135deg, #09090b 0%, #1f0a0a 45%, #120909 100%)',
      },
    },
  },
  plugins: [],
}

