/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(210, 70%, 50%)',
        accent: 'hsl(30, 90%, 55%)',
        bg: 'hsl(210, 25%, 15%)',
        surface: 'hsl(210, 25%, 18%)',
        purple: {
          500: 'hsl(270, 70%, 60%)',
          600: 'hsl(270, 70%, 50%)',
          700: 'hsl(270, 70%, 40%)',
        },
        orange: {
          500: 'hsl(30, 90%, 55%)',
          600: 'hsl(30, 90%, 45%)',
        },
        cyan: {
          400: 'hsl(180, 70%, 60%)',
          500: 'hsl(180, 70%, 50%)',
        }
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
      },
      spacing: {
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210, 25%, 15%, 0.2)',
        'glow': '0 0 20px rgba(147, 51, 234, 0.5)',
        'glow-orange': '0 0 20px rgba(251, 146, 60, 0.5)',
      },
      animation: {
        'pulse-glow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
