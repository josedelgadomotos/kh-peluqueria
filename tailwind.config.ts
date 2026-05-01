import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FAF7F2',
        ink: '#1A1A1A',
        mute: '#6B6B6B',
        accent: { DEFAULT: '#E91E8C', soft: '#FCE7F3', deep: '#B81571' }
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'ui-sans-serif', 'system-ui'],
        display: ['var(--font-display)', 'ui-serif', 'Georgia']
      },
      transitionTimingFunction: { smooth: 'cubic-bezier(0.4, 0, 0.2, 1)' },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        }
      },
      animation: { fadeUp: 'fadeUp 0.6s cubic-bezier(0.4,0,0.2,1) both' }
    }
  },
  plugins: []
};
export default config;
