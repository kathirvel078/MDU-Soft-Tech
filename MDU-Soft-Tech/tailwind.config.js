/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#f8fafc", // clean light base
        foreground: "#0f172a", // primary text (slate-900)

        muted: "#f1f5f9", // soft gray surfaces
        "muted-foreground": "#64748b",

        border: "rgba(15, 23, 42, 0.08)",

        accent: "#3b82f6", // primary blue
        "accent-deep": "#2563eb",

        violet: {
          glow: "#8b5cf6",
        },

        cyan: {
          glow: "#06b6d4",
        },
      },

      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },

      boxShadow: {
        apple: "0 10px 30px rgba(15, 23, 42, 0.08)",
        "apple-hover": "0 20px 60px rgba(59,130,246,0.12)",
        "apple-card": "0 8px 24px rgba(15, 23, 42, 0.06)",
        nav: "0 1px 0 rgba(15, 23, 42, 0.06)",
        glow: "0 0 35px rgba(59,130,246,0.18)",
        "glow-violet": "0 0 40px rgba(139,92,246,0.15)",
      },

      borderRadius: {
        "3xl": "1.5rem",
        "4xl": "2rem",
      },

      backgroundImage: {
        // Light mesh like ZonnetTech SaaS feel
        "mesh-premium":
          "radial-gradient(ellipse 80% 60% at 50% -20%, rgba(59,130,246,0.12), transparent 60%), radial-gradient(ellipse 60% 50% at 100% 0%, rgba(139,92,246,0.10), transparent 50%), radial-gradient(ellipse 50% 40% at 0% 100%, rgba(6,182,212,0.08), transparent 55%)",

        // subtle grid for light UI
        "grid-light":
          "linear-gradient(to right,rgba(15,23,42,0.05) 1px,transparent 1px),linear-gradient(to bottom,rgba(15,23,42,0.05) 1px,transparent 1px)",
      },

      backgroundSize: {
        grid: "3.5rem 3.5rem",
      },

      animation: {
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "fade-in": "fadeIn 0.4s ease-out forwards",
        float: "float 7s ease-in-out infinite",
        "pulse-glow": "pulseGlow 10s ease-in-out infinite",
        shimmer: "shimmer 14s linear infinite",
      },

      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
      },
    },
  },
  plugins: [],
};