/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'crypto-dark': '#0f0f0f',
        'crypto-gray': '#1a1a1a',
        'crypto-border': '#2a2a2a',
        'crypto-green': '#10b981',
        'crypto-red': '#ef4444',
      },
    },
  },
  plugins: [],
}
