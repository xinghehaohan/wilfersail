import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50:  '#eef2ff',
          100: '#c7d4ee',
          200: '#97aedd',
          300: '#6185c8',
          400: '#3a62ae',
          500: '#1e4080',
          600: '#153060',
          700: '#0e2145',
          800: '#08152c',
          900: '#030a17',
          950: '#010408',
        },
        sail: {
          white: '#f8f6f0',
          cream: '#ede8dc',
        },
        accent: {
          DEFAULT: '#e8631a',
          light:   '#f47f3a',
          dark:    '#c04e0f',
        },
        slate: {
          body: '#4a5568',
        },
      },
      fontFamily: {
        sans:  ['var(--font-geist-sans)', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['var(--font-fraunces)', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'gradient-navy': 'linear-gradient(135deg, #030a17 0%, #0e2145 60%, #153060 100%)',
      },
    },
  },
  plugins: [],
}

export default config
