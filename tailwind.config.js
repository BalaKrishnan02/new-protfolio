/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#050507',
        charcoal: {
          950: '#090A0E',
          900: '#0E1016',
          850: '#13161F',
          800: '#181C27',
          700: '#222736',
        },
        muted: {
          400: '#9BA3B4',
          500: '#727A8C',
          600: '#4E5566',
        },
        lime: {
          neon: '#C8FF00',
          dim: '#9ECC00',
        },
        cyan: {
          neon: '#00F0FF',
          dim: '#00B8CC',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', '"Syne"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        brutal: '4px 4px 0px 0px rgba(200, 255, 0, 0.9)',
        'brutal-cyan': '4px 4px 0px 0px rgba(0, 240, 255, 0.85)',
        'brutal-dark': '6px 6px 0px 0px #000000',
        'glow-lime': '0 0 32px -6px rgba(200, 255, 0, 0.45)',
        'glow-cyan': '0 0 32px -6px rgba(0, 240, 255, 0.4)',
      },
      backgroundImage: {
        'grid-dark':
          'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
        'radial-spotlight':
          'radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(200, 255, 0, 0.07), transparent 45%)',
      },
      animation: {
        'spin-slow': 'spin 18s linear infinite',
        'spin-reverse': 'spin 24s linear infinite reverse',
      },
    },
  },
  plugins: [],
};
