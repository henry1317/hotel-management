/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        sand: "#efe1c7",
        ember: "#c06639",
        pine: "#1d3b34",
        mist: "#f7f3eb",
        lake: "#3f7c85",
        charcoal: "#1f2937",
        gold: "#b8955f",
        forest: "#102923"
      },
      boxShadow: {
        soft: "0 20px 50px rgba(29, 59, 52, 0.12)",
        float: "0 28px 70px rgba(16, 41, 35, 0.18)",
        inset: "inset 0 1px 0 rgba(255,255,255,0.5)"
      },
      fontFamily: {
        display: ["'Cormorant Garamond'", "'Times New Roman'", "serif"],
        body: ["'Source Sans 3'", "'Segoe UI'", "sans-serif"]
      },
      backgroundImage: {
        "resort-glow":
          "radial-gradient(circle at top left, rgba(239,225,199,0.8), transparent 35%), radial-gradient(circle at top right, rgba(192,102,57,0.18), transparent 24%), linear-gradient(135deg, #f7f3eb 0%, #f1e7d2 45%, #f9f4ea 100%)",
        "hero-luxury":
          "linear-gradient(135deg, rgba(16,41,35,0.88), rgba(29,59,52,0.62)), radial-gradient(circle at top right, rgba(184,149,95,0.30), transparent 28%)",
        "glass-panel":
          "linear-gradient(180deg, rgba(255,255,255,0.82), rgba(255,255,255,0.62))"
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        shimmer: {
          "0%": { transform: "translateX(-120%)" },
          "100%": { transform: "translateX(220%)" }
        },
        floaty: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" }
        }
      },
      animation: {
        "fade-up": "fade-up 0.8s ease-out both",
        shimmer: "shimmer 1.8s ease-in-out infinite",
        floaty: "floaty 6s ease-in-out infinite"
      }
    },
  },
  plugins: [],
};
