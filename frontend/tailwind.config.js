/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f0f7ff",
          100: "#dceeff",
          200: "#b8ddff",
          300: "#84c4ff",
          400: "#48a3ff",
          500: "#1e82ff",
          600: "#0b63f0",
          700: "#0850c4",
          800: "#0c439c",
          900: "#0f3a7c",
        },
        accent: {
          500: "#ff6b35",
          600: "#f0501a",
        },
      },
      boxShadow: {
        soft: "0 4px 24px rgba(0,0,0,0.06)",
        card: "0 8px 30px rgba(0,0,0,0.08)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};
