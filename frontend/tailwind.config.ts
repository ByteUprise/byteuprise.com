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
<<<<<<< HEAD
      animation:{
=======
      animation: {

>>>>>>> 14cdb9be6e652dddc82bc35a1540f58e24ed843e
        'scroll-infinite': 'scroll 10s linear infinite',
         marquee: 'marquee 20s linear infinite',
      },
      keyframes: {
        scroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
<<<<<<< HEAD
        marquee: 'marquee 20s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
      },
    },
  },
=======
      marquee: {
     '0%': { transform: 'translateX(100%)' },
     '100%': { transform: 'translateX(-100%)' },
    },
     
       
      },

      

    },
  },
  
>>>>>>> 14cdb9be6e652dddc82bc35a1540f58e24ed843e
  plugins: [
    // require('tailwind-scrollbar-hide')
  ],
} satisfies Config;
