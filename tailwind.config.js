export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        'forest-green': '#1B4332',
        'warm-white': '#FAFAF7',
        'gold': '#C9A84C',
        'charcoal': '#1A1A1A',
        'dark-bg': '#0F1F18',
        'dark-text': '#F0EDE4',
        'sea-green': {
          500: '#1B4332',
          600: '#2A5A43',
        },
        orchid: {
          50: '#faf5fc',
          100: '#f2e8f5',
          300: '#e8a0e4',
          500: '#cc60c8',
          700: '#a040a0',
          900: '#6b3a6b',
        },
        thistle: {
          100: '#F0EBE1',
          300: '#D9CEBC',
        },
      },
      fontFamily: {
        serif: ['EB Garamond', 'Georgia', 'serif'],
        decorative: ['Cinzel Decorative', 'serif'],
        display: ['Cormorant Upright', 'serif'],
        mono: ['DM Mono', 'monospace'],
        arabic: ['Noto Sans Arabic', 'Arial', 'sans-serif'],
      },
      animation: {
        'slide-in': 'slideIn 0.8s ease-forwards',
      },
      keyframes: {
        slideIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
