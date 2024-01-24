/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        'poppins': ['poppins', 'sans-serif'],
        'futura': ['Futura']
      },

      colors: {
        theme: {
          light: "white",
          dark: "#121212",
        },
        color: {
          light: "white",
          dark: "black",
        },
      },
      animation: {
        ["infinite-slider"]: "infiniteSlider 20s linear infinite",
      },
      keyframes: {
        infiniteSlider: {
          "0%": { transform: "translateX(0)" },
          "100%": {
            transform: "translateX(calc(-250px * 5))",
          },
        },
      },
      /* Responsive class for 320px width */
      screens: {
        'xs': '320px',
      },
      fontSize: {
        'xs': '0.7rem',
      },
    },
  },

  plugins: [
    require('postcss-nested')(),
    require('@tailwindcss/forms'),
  ],
};