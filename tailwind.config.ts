import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        euroDark: '#080814', // Deeper, richer dark background
        euroPurple: '#6D28D9',
        euroPink: '#E81CFF', // Brighter neon pink
        euroCard: 'rgba(255, 255, 255, 0.03)',
        euroCardHover: 'rgba(255, 255, 255, 0.06)',
      },
      backgroundImage: {
        'neon-gradient': 'linear-gradient(135deg, #E81CFF 0%, #6D28D9 100%)',
        'glass-gradient': 'linear-gradient(180deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)',
      },
      boxShadow: {
        'neon-glow': '0 0 20px rgba(232, 28, 255, 0.4)',
        'gold-glow': '0 0 30px rgba(250, 204, 21, 0.4)',
      }
    },
  },
  plugins: [],
};
export default config;