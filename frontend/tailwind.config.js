/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['JetBrains Mono', 'SFMono-Regular', 'Consolas', 'monospace'],
      },
      colors: {
        surface: {
          DEFAULT: 'rgb(var(--surface-800) / <alpha-value>)',
          50: 'rgb(var(--surface-50) / <alpha-value>)', 100: 'rgb(var(--surface-100) / <alpha-value>)',
          200: 'rgb(var(--surface-200) / <alpha-value>)', 300: 'rgb(var(--surface-300) / <alpha-value>)',
          400: 'rgb(var(--surface-400) / <alpha-value>)', 500: 'rgb(var(--surface-500) / <alpha-value>)',
          600: 'rgb(var(--surface-600) / <alpha-value>)', 700: 'rgb(var(--surface-700) / <alpha-value>)',
          750: 'rgb(var(--surface-750) / <alpha-value>)', 800: 'rgb(var(--surface-800) / <alpha-value>)',
          850: 'rgb(var(--surface-850) / <alpha-value>)', 900: 'rgb(var(--surface-900) / <alpha-value>)',
          950: 'rgb(var(--surface-950) / <alpha-value>)',
        },
        primary: {
          DEFAULT: 'rgb(var(--primary) / <alpha-value>)', light: 'rgb(var(--primary-light) / <alpha-value>)',
          dark: 'rgb(var(--primary-dark) / <alpha-value>)', muted: 'rgb(var(--primary-muted) / <alpha-value>)',
        },
        accent: {
          DEFAULT: 'rgb(var(--accent) / <alpha-value>)', light: 'rgb(var(--accent-light) / <alpha-value>)',
          dark: 'rgb(var(--accent-dark) / <alpha-value>)',
        },
        content: {
          primary: 'rgb(var(--content-primary) / <alpha-value>)', secondary: 'rgb(var(--content-secondary) / <alpha-value>)',
          tertiary: 'rgb(var(--content-tertiary) / <alpha-value>)', inverse: 'rgb(var(--content-inverse) / <alpha-value>)',
        },
        border: {
          DEFAULT: 'rgb(var(--border-default) / <alpha-value>)', light: 'rgb(var(--border-light) / <alpha-value>)',
          strong: 'rgb(var(--border-strong) / <alpha-value>)', accent: 'rgb(var(--border-accent) / <alpha-value>)',
        },
        success: { DEFAULT: '#2D7D5F', light: '#4FA984', dark: '#1F5C45', muted: '#DCECE5' },
        warning: { DEFAULT: '#A66B21', light: '#C38A3F', dark: '#754A17', muted: '#F2E7D7' },
        danger: { DEFAULT: '#A64545', light: '#C56767', dark: '#743030', muted: '#F1DEDE' },
      },
      borderRadius: { sm: '10px', DEFAULT: '14px', md: '16px', lg: '20px', xl: '24px', '2xl': '30px', '3xl': '36px' },
      boxShadow: {
        subtle: '0 1px 2px rgba(9,9,11,.06)',
        card: '0 18px 60px rgba(9,9,11,.10), inset 0 1px 0 rgba(255,255,255,.72)',
        elevated: '0 24px 80px rgba(9,9,11,.14), inset 0 1px 0 rgba(255,255,255,.72)',
        floating: '0 32px 100px rgba(9,9,11,.18), inset 0 1px 0 rgba(255,255,255,.74)',
      },
      fontSize: {
        '2xs': ['0.75rem', { lineHeight: '1rem' }], xs: ['0.8125rem', { lineHeight: '1.125rem' }],
        sm: ['0.875rem', { lineHeight: '1.35rem' }], base: ['1rem', { lineHeight: '1.6rem' }],
        lg: ['1.125rem', { lineHeight: '1.75rem' }], xl: ['1.25rem', { lineHeight: '1.8rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }], '3xl': ['1.875rem', { lineHeight: '2.2rem' }],
        '4xl': ['2.5rem', { lineHeight: '2.7rem' }],
      },
      transitionTimingFunction: { engineered: 'cubic-bezier(0.22, 1, 0.36, 1)', spring: 'cubic-bezier(0.16, 1, 0.3, 1)' },
      transitionDuration: { 120: '120ms', 140: '140ms', 160: '160ms', 240: '240ms', 320: '320ms' },
      backdropBlur: { glass: '28px', dense: '40px' },
    },
  },
  plugins: [],
}
