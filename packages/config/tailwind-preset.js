/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fef7f2',
          100: '#fdebe0',
          200: '#fad3bc',
          300: '#f6b48c',
          400: '#f08a5b',
          500: '#e76a3a',
          600: '#d4501f',
          700: '#b03d18',
          800: '#8c321a',
          900: '#722b1a',
        },
        ink: {
          DEFAULT: '#1a1a1a',
          soft: '#4a4a4a',
          muted: '#8a8a8a',
        },
        surface: {
          DEFAULT: '#ffffff',
          alt: '#f7f5f2',
          border: '#e8e6e3',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.5rem',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'clip-reveal': {
          '0%': { clipPath: 'inset(0 100% 0 0)' },
          '100%': { clipPath: 'inset(0 0 0 0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        'fade-up': 'fade-up 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'clip-reveal': 'clip-reveal 1.2s cubic-bezier(0.77, 0, 0.175, 1) forwards',
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
};
