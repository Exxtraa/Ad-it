/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-black': '#000000',
        'bg-card': '#0c0c0e',
        'bg-card-hover': '#121215',
        'neon-green': '#00ffb3',
        'neon-green-dim': 'rgba(0, 255, 179, 0.1)',
        'neon-blue': '#00d9ff',
      },
      fontFamily: {
        heading: ['Outfit', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'neon-glow': '0 0 15px rgba(0, 255, 179, 0.35)',
        'neon-glow-strong': '0 0 25px rgba(0, 255, 179, 0.55)',
        'blue-glow': '0 0 15px rgba(0, 217, 255, 0.3)',
      },
      animation: {
        'scroll': 'scroll 30s linear infinite',
        'pulse-fast': 'pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        scroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      }
    },
  },
  plugins: [],
}
