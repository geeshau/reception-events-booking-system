import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
      colors: {
        brand: {
          blue: '#1366E6',
          navy: '#0F172A',
          orange: '#F97316',
          emerald: '#10B981',
          violet: '#8B5CF6',
          crimson: '#EF4444',
        },
        neutral: {
          body: '#475569',
          muted: '#94A3B8',
        },
        surface: {
          page: '#F8FAFC',
          card: '#FFFFFF',
        },
        primary: {
          50: '#EFF6FF',
          100: '#DBEAFE',
          500: '#1366E6',
          600: '#1059CC',
          700: '#0D4DB3',
        },
        secondary: {
          500: '#F97316',
        },
      },
    },
  },
  plugins: [],
};
export default config;
