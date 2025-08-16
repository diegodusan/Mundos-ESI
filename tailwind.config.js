/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./mundos/**/*.{html,js}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        'sans': ['Fredoka', 'sans-serif'],
      },
      colors: {
        'brand-purple': '#6c5ce7',
        'brand-pink': '#fd79a8',
        'brand-blue': '#74b9ff',
        'brand-green': '#00b894',
        'brand-yellow': '#fdcb6e',
        'brand-red': '#d63031',
        'dark-bg': '#1e272e',
        'dark-card': '#2d3436',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-25px) rotate(10deg)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(253, 203, 110, 0.4)' },
          '50%': { boxShadow: '0 0 35px rgba(253, 203, 110, 0.8)' },
        }
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}