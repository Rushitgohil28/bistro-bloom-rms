/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Fraunces"', 'Georgia', 'serif']
      },
      colors: {
        cream: '#FFFBF5',
        warm: '#FAF5EE',
        terracotta: '#E85D2A',
        basil: '#16A34A',
        espresso: '#1F1A17'
      }
    }
  },
  plugins: []
};
