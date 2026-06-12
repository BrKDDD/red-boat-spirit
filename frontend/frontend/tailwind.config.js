/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'red-primary': '#8B1A1A',      // 深红
        'red-accent': '#C8232C',       // 朱红
        'gold': '#D4AF37',             // 金色
        'bg-light': '#FAF7F2',         // 浅米白
        'bg-gray': '#F5F5F0',          // 低饱和灰白
      },
    },
  },
  plugins: [],
}
