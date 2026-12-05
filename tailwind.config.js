/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0B0D10',
        slateSurface: '#12151A',
        cardSurface: '#181C22',
        warmWhite: '#F1F0EC',
        ash: '#9298A1',
        burnt: '#E58B55',
        line: '#292D34',
      },
      fontFamily: {
        sans: ['Satoshi', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      letterSpacing: {
        editorial: '-0.035em',
      },
    },
  },
  plugins: [],
};
