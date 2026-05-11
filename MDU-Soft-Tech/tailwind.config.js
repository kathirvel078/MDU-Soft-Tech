/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#030712",
        foreground: "#f8fafc",
        muted: "#0f172a",
        "muted-foreground": "#94a3b8",
        border: "rgba(148, 163, 184, 0.12)",
        accent: "#38bdf8",
        "accent-deep": "#0284c7",
        violet: {
          glow: "#a78bfa",
        },
        cyan: {
          glow: "#22d3ee",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        apple: "0 2px 20px rgba(0,0,0,0.35), 0 1px 4px rgba(0,0,0,0.25)",
        "apple-hover": "0 12px 48px rgba(56,189,248,0.12), 0 4px 16px rgba(0,0,0,0.45)",
        "apple-card": "0 4px 24px rgba(0,0,0,0.4)",
        nav: "0 1px 0 rgba(148,163,184,0.08)",
        glow: "0 0 40px rgba(56,189,248,0.15)",
        "glow-violet": "0 0 48px rgba(167,139,250,0.12)",
      },
      borderRadius: {
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
      backgroundImage: {
        "grid-dark":
          "linear-gradient(to right,rgba(148,163,184,0.08) 1px,transparent 1px),linear-gradient(to bottom,rgba(148,163,184,0.08) 1px,transparent 1px)",
        "mesh-premium":
          "radial-gradient(ellipse 80% 60% at 50% -30%, rgba(56,189,248,0.22), transparent 55%), radial-gradient(ellipse 60% 50% at 100% 0%, rgba(167,139,250,0.18), transparent 45%), radial-gradient(ellipse 50% 40% at 0% 100%, rgba(34,211,238,0.12), transparent 50%)",
        "radial-fade": "radial-gradient(ellipse 70% 60% at 50% 0%,#000 60%,transparent 100%)",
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
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "0.95" },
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
