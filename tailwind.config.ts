import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        app: '#0f172a',
        card: '#1e293b',
        card2: '#334155',
        border: '#334155',
        accent: '#f59e0b',
        'accent-light': '#fcd34d',
        eco: '#10b981',
      },
    },
  },
  plugins: [],
} satisfies Config
