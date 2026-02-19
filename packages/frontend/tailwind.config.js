/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        joya: {
          dark: '#0a3d46',
          teal: '#0d5757',
          tealLight: '#e7f5f4',
          orange: '#e37051',
          orangeHover: '#d65f3f',
          orangeLight: '#F6B8A6',
          orangeSoft: '#FCE6DE',
          orangeWash: '#f7ece9',
          golden: '#f3a31c',
          success: '#22c55e',
          blue: '#234A63',
          blueDark: '#1E3A5F',
        },
      },
    },
  },
  plugins: [],
};
