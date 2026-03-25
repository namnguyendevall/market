/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-dark': '#0f172a',
        'brand-accent': '#6366f1',
        'brand-glass': 'rgba(255, 255, 255, 0.05)',
      },
    },
  },
  plugins: [],
}
