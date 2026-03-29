/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      colors: {
        base: '#f3f2fa',
        card: '#ffffff',
        elevated: '#ffffff',
        primary: '#6d28d9',
        'primary-light': '#8b5cf6',
        'text-1': '#0d0d1a',
        'text-2': '#374151',
        'text-3': '#9ca3af',
      },
      animation: {
        'surveillance-scroll': 'surveillance-scroll 40s linear infinite',
        'slide-down': 'slide-down 0.25s ease forwards',
        'fade-in': 'fade-in 0.2s ease forwards',
        'pulse-glow': 'pulse-glow 2.5s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
        'story-progress': 'story-progress 4s linear forwards',
      },
      keyframes: {
        'surveillance-scroll': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'slide-down': {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(109,40,217,0)' },
          '50%': { boxShadow: '0 0 20px 4px rgba(109,40,217,0.25)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        'story-progress': {
          '0%': { width: '0%' },
          '100%': { width: '100%' },
        },
      },
      boxShadow: {
        card: '0 1px 3px rgba(0,0,0,0.07), 0 1px 2px rgba(0,0,0,0.04)',
        'card-hover': '0 4px 12px rgba(0,0,0,0.1), 0 2px 4px rgba(0,0,0,0.06)',
        modal: '0 20px 60px rgba(0,0,0,0.15), 0 8px 24px rgba(0,0,0,0.08)',
      },
    },
  },
  plugins: [],
}
