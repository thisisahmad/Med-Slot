/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Outfit', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'hero': ['clamp(2.75rem,6vw,4.5rem)', { lineHeight: '1.05', fontWeight: '700', letterSpacing: '-0.03em' }],
        'display': ['clamp(2.25rem,4vw,3.5rem)', { lineHeight: '1.08', fontWeight: '700', letterSpacing: '-0.025em' }],
        'h1': ['2.5rem', { lineHeight: '1.12', fontWeight: '700', letterSpacing: '-0.02em' }],
        'h2': ['2rem', { lineHeight: '1.15', fontWeight: '600', letterSpacing: '-0.015em' }],
        'h3': ['1.5rem', { lineHeight: '1.2', fontWeight: '600' }],
        'h4': ['1.25rem', { lineHeight: '1.3', fontWeight: '600' }],
        'h5': ['1.125rem', { lineHeight: '1.35', fontWeight: '500' }],
        'h6': ['1rem', { lineHeight: '1.4', fontWeight: '500' }],
        'body': ['1rem', { lineHeight: '1.65', fontWeight: '400' }],
        'body-sm': ['0.875rem', { lineHeight: '1.55', fontWeight: '400' }],
        'small': ['0.75rem', { lineHeight: '1.45', fontWeight: '400' }],
        'micro': ['0.6875rem', { lineHeight: '1.4', fontWeight: '500', letterSpacing: '0.08em' }],
      },
      spacing: {
        'section': '7rem',
        'section-sm': '4.5rem',
        '18': '4.5rem',
        '22': '5.5rem',
      },
      borderRadius: {
        'card': '1.25rem',
        'glass': '1.5rem',
        'button': '9999px',
        'input': '0.875rem',
        'pill': '9999px',
      },
      gridTemplateColumns: {
        'auto': 'repeat(auto-fill, minmax(240px, 1fr))',
        'auto-sm': 'repeat(auto-fill, minmax(200px, 1fr))',
      },
      colors: {
        void: {
          DEFAULT: '#050810',
          deep: '#030508',
        },
        surface: {
          DEFAULT: '#0a0f1a',
          card: 'rgba(255,255,255,0.035)',
          elevated: '#111827',
          muted: '#1a2234',
        },
        accent: {
          DEFAULT: '#2DD4BF',
          bright: '#5EEAD4',
          muted: '#14B8A6',
          dim: '#0F766E',
          glow: 'rgba(45, 212, 191, 0.45)',
        },
        violet: {
          DEFAULT: '#8B5CF6',
          glow: 'rgba(139, 92, 246, 0.35)',
        },
        primary: {
          DEFAULT: '#2DD4BF',
          dark: '#0F766E',
          light: '#5EEAD4',
          50: '#F0FDFA',
          100: '#CCFBF1',
          200: '#99F6E4',
        },
        secondary: {
          DEFAULT: '#8B5CF6',
          light: '#A78BFA',
          dark: '#7C3AED',
        },
        neutral: {
          50: '#F8FAFC',
          100: '#E2E8F0',
          200: '#CBD5E1',
          300: '#94A3B8',
          400: '#64748B',
          500: '#475569',
          600: '#334155',
          700: '#1E293B',
          800: '#131B2E',
          900: '#0C1220',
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
        'glass': '0 8px 32px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255,255,255,0.06)',
        'glass-hover': '0 16px 48px rgba(0, 0, 0, 0.45), 0 0 40px rgba(45, 212, 191, 0.12), inset 0 1px 0 rgba(255,255,255,0.08)',
        'glow-accent': '0 0 40px rgba(45, 212, 191, 0.35)',
        'glow-violet': '0 0 40px rgba(139, 92, 246, 0.25)',
        'card': '0 4px 24px rgba(0, 0, 0, 0.25)',
        'card-hover': '0 20px 50px rgba(0, 0, 0, 0.4), 0 0 30px rgba(45, 212, 191, 0.1)',
        'soft': '0 2px 16px rgba(0, 0, 0, 0.2)',
        'inner-glow': 'inset 0 1px 0 rgba(255,255,255,0.08)',
      },
      backgroundImage: {
        'mesh-hero': 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(45,212,191,0.18), transparent 60%), radial-gradient(ellipse 50% 40% at 90% 20%, rgba(139,92,246,0.12), transparent 50%), radial-gradient(ellipse 40% 30% at 10% 80%, rgba(45,212,191,0.08), transparent 50%)',
        'mesh-mobile': 'radial-gradient(ellipse 100% 80% at 50% 0%, rgba(45,212,191,0.2), transparent 55%), radial-gradient(ellipse 60% 50% at 100% 50%, rgba(139,92,246,0.1), transparent 50%)',
        'gradient-accent': 'linear-gradient(135deg, #2DD4BF 0%, #14B8A6 50%, #8B5CF6 100%)',
        'gradient-text': 'linear-gradient(135deg, #FFFFFF 0%, #5EEAD4 50%, #A78BFA 100%)',
      },
      animation: {
        'shimmer': 'shimmer 1.8s ease-in-out infinite',
        'marquee': 'marquee 40s linear infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
