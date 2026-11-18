import type { Config } from "tailwindcss";

// MERGED 18 Nov 2026 (draft rebuild): main's config (animations, keyframes,
// custom gradients) + the rebuild's brand tokens (hsl() background/foreground
// matching globals.css HSL channels, primary, brand purple, Space Grotesk/Inter).
// The rebuild's leaner config dropped main's animation utilities, which kept
// marquee components still use — so main's theme is preserved here.

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        brand: {
          DEFAULT: "#8C52FF",
          dark: "#6D28D9",
          light: "#A78BFA",
        },
      },

      animation: {
        'scroll-infinite': 'scroll 10s linear infinite',
        "loop-scroll": "loop-scroll 8s infinite linear",
        'left-to-right': 'left-to-right 0.5s forwards',
        'right-to-left': 'right-to-left 0.5s forwards',
        zoomInOut: "zoomInOut 5s ease-in-out infinite", // Add zoomInOut animation
      },

      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
        "loop-scroll": {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-100%)" },
        },
        "left-to-right": {
          '0%': { transform: 'scaleX(0)', transformOrigin: 'left' },
          '100%': { transform: 'scaleX(1)', transformOrigin: 'left' },
        },
        "right-to-left": {
          '0%': { transform: 'scaleX(1)', transformOrigin: 'right' },
          '100%': { transform: 'scaleX(0)', transformOrigin: 'right' },
        },
        // Add zoomInOut keyframe
        zoomInOut: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.1)' },
          '100%': { transform: 'scale(1)' },
        },
      },

      backgroundImage: {
        'custom-gradient': 'linear-gradient(148deg, black 65%, #8C52FF 98%)',
        'custom-gradient-2': 'linear-gradient(127.46deg, #000000 2.36%, #000000 74.42%, rgba(140, 82, 255, 0.5) 104.87%)',
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [
    //  require('tailwind-scrollbar-hide')
  ],
} satisfies Config;
