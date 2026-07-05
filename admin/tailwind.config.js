/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Outfit', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display': ['3.5rem', { lineHeight: '1.1', fontWeight: '700' }],
        'h1': ['2.5rem', { lineHeight: '1.2', fontWeight: '700' }],
        'h2': ['2rem', { lineHeight: '1.25', fontWeight: '600' }],
        'h3': ['1.5rem', { lineHeight: '1.3', fontWeight: '600' }],
        'h4': ['1.25rem', { lineHeight: '1.4', fontWeight: '600' }],
        'h5': ['1.125rem', { lineHeight: '1.4', fontWeight: '500' }],
        'h6': ['1rem', { lineHeight: '1.5', fontWeight: '500' }],
        'body': ['1rem', { lineHeight: '1.6', fontWeight: '400' }],
        'body-sm': ['0.875rem', { lineHeight: '1.5', fontWeight: '400' }],
        'small': ['0.75rem', { lineHeight: '1.4', fontWeight: '400' }],
      },
      spacing: {
        'section': '5rem',
        'section-sm': '3rem',
      },
      borderRadius: {
        'card': '1rem',
        'button': '9999px',
        'input': '0.75rem',
      },
      gridTemplateColumns: {
        'auto': 'repeat(auto-fill, minmax(200px, 1fr))',
      },
      colors: {
        void: {
          DEFAULT: '#050810',
          deep: '#030508',
        },
        accent: {
          DEFAULT: '#2DD4BF',
          bright: '#5EEAD4',
          dim: '#0F766E',
        },
        primary: {
          DEFAULT: '#2DD4BF',
          dark: '#5EEAD4',
          light: '#5EEAD4',
          50: 'rgba(45, 212, 191, 0.10)',
          100: 'rgba(45, 212, 191, 0.18)',
          200: 'rgba(45, 212, 191, 0.28)',
        },
        secondary: {
          DEFAULT: '#8B5CF6',
          light: '#A78BFA',
          dark: '#7C3AED',
        },
        surface: {
          DEFAULT: '#050810',
          card: '#0d1424',
          muted: '#111a2c',
        },
        /* Inverted scale so existing text-neutral-800 headings render light on dark */
        neutral: {
          50: '#141c2e',
          100: '#1c2638',
          200: '#2a3650',
          300: '#3d4c6b',
          400: '#64748B',
          500: '#94A3B8',
          600: '#CBD5E1',
          700: '#E2E8F0',
          800: '#F1F5F9',
          900: '#F8FAFC',
        },
        success: {
          DEFAULT: '#34D399',
          light: 'rgba(52, 211, 153, 0.15)',
        },
        error: {
          DEFAULT: '#F87171',
          light: 'rgba(248, 113, 113, 0.15)',
        },
        warning: {
          DEFAULT: '#FBBF24',
          light: 'rgba(251, 191, 36, 0.15)',
        },
      },
      boxShadow: {
        'card': '0 4px 24px rgba(0, 0, 0, 0.3)',
        'card-hover': '0 12px 32px rgba(0, 0, 0, 0.45), 0 0 24px rgba(45, 212, 191, 0.1)',
        'soft': '0 2px 12px rgba(0, 0, 0, 0.25)',
        'glow-accent': '0 0 32px rgba(45, 212, 191, 0.3)',
      },
      animation: {
        'shimmer': 'shimmer 1.8s ease-in-out infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}
