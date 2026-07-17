/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans:    ['"Inter"', 'system-ui', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        ink:    '#07070D',
        ink2:   '#0C0D17',
        paper:  '#F5F6FA',
        iris:   { DEFAULT: '#6366F1', light: '#818CF8' },
        violet2:'#8B5CF6',
        fuchsia2:'#D946EF',
        cyan2:  '#22D3EE',
        teal2:  '#2DD4BF',
        rose2:  '#FB7185',
      },
      animation: {
        'spin-slow': 'spin 18s linear infinite',
        'float':     'float 7s ease-in-out infinite',
        'float-d':   'float 7s ease-in-out 1.5s infinite',
        'shimmer':   'shimmer 3s linear infinite',
        'pulse-dot': 'pulseDot 2s ease-in-out infinite',
        'gradient-x':'gradientX 8s ease infinite',
        'marquee':   'marquee 38s linear infinite',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%':     { transform: 'translateY(-14px) rotate(2deg)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        pulseDot: {
          '0%,100%': { opacity: '1', transform: 'scale(1)' },
          '50%':     { opacity: '0.35', transform: 'scale(0.7)' },
        },
        gradientX: {
          '0%,100%': { backgroundPosition: '0% 50%' },
          '50%':     { backgroundPosition: '100% 50%' },
        },
        marquee: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
