/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['var(--font-fraunces)', 'serif'],
        sans: ['var(--font-dm-sans)', 'sans-serif'],
      },
      colors: {
        bg: '#07070e',
        surface: '#0f0f1a',
        surface2: '#17172a',
        border: 'rgba(255,255,255,0.07)',
        border2: 'rgba(255,255,255,0.13)',
        accent: '#6C63FF',
        accent2: '#9b93ff',
        muted: '#6b6b88',
      },
    },
  },
  plugins: [],
}
