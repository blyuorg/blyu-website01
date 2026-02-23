/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#F8F7F5",
        surface: "#FFFFFF",
        primary: "#1F4959",
        secondary: "#5C7C89",
        tertiary: "#011425",
        body: "#0A0A0B",
        muted: "#5A5A6A",
        border: "rgba(0,0,0,0.07)",
      },
      fontFamily: {
        sans: ['"DM Sans"', 'sans-serif'],
        display: ['"Syne"', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #1F4959, #5C7C89, #011425)',
      }
    },
  },
  plugins: [],
}
