module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0b3d91",
        accent: "#d0efff",
      },
      backgroundImage: {
        "home-hero": "url('/src/assets/home-hero.jpg')",
        "destination-hero": "url('/src/assets/destination-hero.jpg')",
        "crew-hero": "url('/src/assets/crew-hero.jpg')",
        "technology-hero": "url('/src/assets/technology-hero.jpg')",
      },
      fontFamily: {
        sans: ["Barlow Condensed", "sans-serif"],
        serif: ["Bellefair", "serif"],
      },
    },
  },
  plugins: [],
};
