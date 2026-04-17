/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Fraunces', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        paper: '#F7F5F0',
        ink: {
          DEFAULT: '#1A1A1A',
          soft: '#2C2A28',
          muted: '#57534E',
          faint: '#8C857C',
        },
        rule: '#E6E1D8',
        accent: {
          DEFAULT: '#1F4B4A',
          soft: '#2E6B68',
          wash: '#E8EFEE',
        },
        flag: {
          amber: '#B8864B',
          red: '#9B3D2E',
          green: '#3E6B4C',
        },
      },
      boxShadow: {
        card: '0 1px 2px rgba(26,26,26,0.04), 0 1px 0 rgba(26,26,26,0.02)',
        drawer: '-12px 0 32px rgba(26,26,26,0.08)',
      },
      letterSpacing: {
        wider2: '0.14em',
      },
    },
  },
  plugins: [],
};
