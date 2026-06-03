/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        kaiti: ['KaiTi', 'STKaiti', 'SimKai', '楷体', '华文楷体', 'serif'],
      },
    },
  },
  plugins: [],
}
