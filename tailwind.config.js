/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
  fontFamily:{
    'poppins':['poppins', 'sans-serif'],
    'futura':['Futura']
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
    },
  },

  plugins: [
    require('@tailwindcss/forms'),
    // Add any other plugins if needed
  ],
};