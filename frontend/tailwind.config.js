/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'red-primary': '#8B1A1A',
        'red-accent': '#C8232C',
        'red-dark': '#5C0C0C',
        'gold': '#D4AF37',
        'gold-light': '#F4E5B8',
        'bg-light': '#FAF7F2',
        'bg-gray': '#F5F5F0',
      },
      backgroundImage: {
        'red-gradient': 'linear-gradient(135deg, #8B1A1A 0%, #C8232C 100%)',
        'gold-shine': 'linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.3), transparent)',
      },
    },
  },
  plugins: [],
}
