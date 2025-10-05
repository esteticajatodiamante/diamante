/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/react-app/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        'xs': '475px',
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
      },
      animation: {
        'pulse': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce': 'bounce 1s infinite',
        'fade-in': 'fadeIn 1s ease-in-out',
        'color-shift': 'colorShift 3s ease-in-out infinite',
        'gold-glow': 'goldGlow 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        colorShift: {
          '0%': { color: '#ef4444' },
          '25%': { color: '#f59e0b' },
          '50%': { color: '#8b5cf6' },
          '75%': { color: '#f59e0b' },
          '100%': { color: '#ef4444' },
        },
        goldGlow: {
          '0%, 100%': { 
            textShadow: '0 0 5px rgba(245, 158, 11, 0.5)',
          },
          '50%': { 
            textShadow: '0 0 20px rgba(245, 158, 11, 0.8), 0 0 30px rgba(245, 158, 11, 0.6)',
          },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      }
    },
  },
  plugins: [],
};
