/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        nsa: {
          navy: '#07172E',
          dark: '#102746',
          blue: '#168BFF',
          cyan: '#37C5E8',
          light: '#F4F7FB',
          surface: '#0B1D38',
          border: 'rgba(255, 255, 255, 0.08)',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        'glow-blue': '0 0 40px -8px rgba(22, 139, 255, 0.4)',
        'glow-cyan': '0 0 40px -8px rgba(55, 197, 232, 0.35)',
        'card-dark': '0 12px 40px -12px rgba(2, 8, 20, 0.65), inset 0 1px 0 0 rgba(255, 255, 255, 0.08)',
        'card-light': '0 12px 32px -12px rgba(7, 23, 46, 0.08), 0 1px 3px 0 rgba(7, 23, 46, 0.04)',
      },
      backgroundImage: {
        'hero-radial': 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(22, 139, 255, 0.22), transparent 65%)',
        'linear-glow': 'radial-gradient(60% 50% at 50% 0%, rgba(55, 197, 232, 0.14), transparent 70%)',
      },
    },
  },
  plugins: [],
}
