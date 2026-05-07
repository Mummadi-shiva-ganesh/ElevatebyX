/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#090806",
        night: "#12100d",
        graphite: "#1c1a17",
        smoke: "#a9a39a",
        champagne: "#d6b46d",
        gold: "#f0ca76"
      },
      fontFamily: {
        display: ["Playfair Display", "Georgia", "serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 24px 80px rgba(214, 180, 109, 0.18)",
        glass: "0 20px 70px rgba(0, 0, 0, 0.32)"
      }
    }
  },
  plugins: []
};
