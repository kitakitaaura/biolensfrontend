import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#07090D",
        panel: "#10141B",
        line: "rgba(148, 163, 184, 0.16)",
        text: "#F8FAFC",
        muted: "#94A3B8",
        blue: "#3B82F6",
        cyan: "#38BDF8",
        violet: "#7C3AED",
        success: "#10B981",
        danger: "#EF4444"
      },
      fontFamily: {
        sans: ["Inter", "Geist", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "monospace"]
      },
      boxShadow: {
        glow: "0 0 40px rgba(56, 189, 248, 0.16)",
        lift: "0 24px 80px rgba(0, 0, 0, 0.34)"
      },
      backgroundImage: {
        "radial-blue": "radial-gradient(circle at 50% 0%, rgba(59, 130, 246, .24), transparent 34%)"
      }
    }
  },
  plugins: []
};

export default config;
