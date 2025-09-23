import type { Config } from 'tailwindcss';

/**
 * Tailwind color tokens map to two documented palettes (see COPY.md):
 * - Focused Navy (default via :root CSS custom properties)
 * - Modern Slate (activate with `.theme-modern-slate` on <html>)
 */
const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1.5rem',
        xl: '3rem'
      }
    },
    extend: {
      colors: {
        primary: {
          DEFAULT: 'var(--color-primary)',
          foreground: 'var(--color-primary-foreground)',
          subtle: 'var(--color-primary-soft)'
        },
        secondary: {
          DEFAULT: 'var(--color-secondary)',
          foreground: 'var(--color-secondary-foreground)'
        },
        accent: {
          DEFAULT: 'var(--color-accent)',
          foreground: 'var(--color-accent-foreground)',
          soft: 'var(--color-accent-soft)'
        },
        neutral: {
          50: '#f8fafc',
          100: '#eef2f6',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a'
        }
      },
      boxShadow: {
        card: '0 24px 60px -30px rgba(15, 23, 42, 0.6)',
        focus: '0 0 0 4px rgba(19, 65, 163, 0.18)'
      },
      fontFamily: {
        sans: ['var(--font-body)', 'Inter', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: [
    function ({ addVariant }) {
      addVariant('supports-backdrop', '@supports ((-webkit-backdrop-filter: none) or (backdrop-filter: none))');
    }
  ]
};

export default config;
