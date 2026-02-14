/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primarytitle: '#127369',
        pirmaryContent: '#4C5958',
        pirmarySubContent:'#8AA6A3',
        primaryBase:'#a9b5b4',
        primaryAccent:'#10403B',
        primaryBg:'#f6f6f6',
      },
    },
  },
  plugins: [],
}