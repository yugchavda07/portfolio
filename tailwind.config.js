/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0b0b0f',
        surface: '#13131a',
        mist: '#eef0f7',
        accent: '#ff9f43',
        accentSoft: '#ffd08f',
        cyan: '#66e3ff',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(255,255,255,0.08), 0 24px 80px rgba(0,0,0,0.45)',
      },
      backgroundImage: {
        'hero-radial':
          'radial-gradient(circle at top, rgba(255,159,67,0.26), transparent 24%), radial-gradient(circle at 80% 10%, rgba(102,227,255,0.16), transparent 20%), linear-gradient(180deg, #121018 0%, #08080b 100%)',
      },
      fontFamily: {
        display: ['Manrope', 'system-ui', 'sans-serif'],
        heading: ['Space Grotesk', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 0.7s ease-out forwards',
        'fade-in-up': 'fadeInUp 0.7s ease-out forwards',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(255,159,67,0.15)' },
          '50%': { boxShadow: '0 0 40px rgba(255,159,67,0.3)' },
        },
      },
    },
  },
  plugins: [],
}
