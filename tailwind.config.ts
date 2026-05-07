import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Himalayan dawn palette
        ivory: {
          DEFAULT: "#FBF6EE",
          50: "#FFFCF6",
          100: "#FBF6EE",
          200: "#F4EADB",
        },
        dawn: {
          50: "#FFF5F0",
          100: "#FCE7DA",
          200: "#F8C9B0",
          300: "#F0A487",
          400: "#E68468",
          500: "#D36B57",
          600: "#B0533F",
          700: "#86402F",
        },
        mountain: {
          50: "#EEF3F7",
          100: "#D7E2EC",
          200: "#AFC4D6",
          300: "#7E9DB6",
          400: "#557A95",
          500: "#3A5C73",
          600: "#2A4459",
          700: "#1F3344",
          800: "#152230",
        },
        sage: {
          100: "#E5EDE3",
          200: "#C8D6C4",
          300: "#9DB29A",
          400: "#728F71",
        },
        gold: {
          DEFAULT: "#C99A57",
          dark: "#9C7437",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "dawn-gradient":
          "linear-gradient(135deg, #FFF5F0 0%, #FCE7DA 35%, #D7E2EC 100%)",
        "mountain-fade":
          "linear-gradient(180deg, rgba(251,246,238,0) 0%, rgba(251,246,238,0.85) 60%, #FBF6EE 100%)",
      },
      boxShadow: {
        soft: "0 10px 30px -12px rgba(31, 51, 68, 0.18)",
        glow: "0 0 60px -10px rgba(240, 164, 135, 0.55)",
      },
      animation: {
        "fade-up": "fadeUp 0.8s ease-out forwards",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 2.5s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
