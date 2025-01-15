import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      animation: {
        'scroll-infinite': 'scroll 10s linear infinite',
        "loop-scroll" : "loop-scroll 8s infinite linear",
      },
  
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
        "loop-scroll" : {
          from : {transform : "translateX(0)"},
          to : {transform : "translateX(-100 %)"},
        },
       
      },
      marquee: {
     '0%': { transform: 'translateX(100%)' },
     '100%': { transform: 'translateX(-100%)' },
    },
    backgroundImage: {
      'custom-gradient': 'linear-gradient(148deg, black 65%, #8C52FF 98%)',
    },
       
  },

      

  },
  
  

  plugins: [
    //  require('tailwind-scrollbar-hide')
  ],
} satisfies Config;
