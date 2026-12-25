import forms from '@tailwindcss/forms';
import type { Config } from 'tailwindcss';

// Colours, spacing and corners come from the Stitch design (design/stitch.html).
export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'primary': '#B7CBBE',
        'on-primary': '#22342A',
        'primary-container': '#394B40',
        'on-primary-container': '#D3E8D9',
        'secondary': '#C1C8C2',
        'on-secondary': '#2B322D',
        'secondary-container': '#434B46',
        'on-secondary-container': '#DDE4DD',
        'background': '#131413',
        'on-background': '#E4E2E0',
        'surface': '#131413',
        'surface-container-lowest': '#0D0E0D',
        'surface-container-low': '#1B1C1B',
        'surface-container': '#1F201F',
        'surface-container-high': '#292A29',
        'on-surface': '#E4E2E0',
        'on-surface-variant': '#C3C8C2',
        'outline': '#8D928D',
        'outline-variant': '#434844',
        'error': '#FFB4AB',
        'on-error': '#690005',
      },
      borderRadius: {
        'none': '0px',
        'sm': '4px',
        'DEFAULT': '8px',
        'md': '12px',
        'full': '9999px',
      },
      spacing: {
        'gutter-xs': '4px',
        'gutter-sm': '8px',
        'gutter-md': '16px',
        'gutter-lg': '24px',
        'gutter-xl': '32px',
        'section-sm': '48px',
        'section-lg': '80px',
        'page-margin': '24px',
      },
      // Two typefaces: DM Sans for everything, Playfair Display italic for the accent line of a heading.
      fontFamily: {
        sans: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
        accent: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
      // One size per role, growing with the screen.
      fontSize: {
        display: ['clamp(2.1rem, 1rem + 4.9vw, 5rem)', { lineHeight: '1.08', letterSpacing: '-0.03em', fontWeight: '500' }],
        heading: ['clamp(2.25rem, 1.5rem + 2.6vw, 3.5rem)', { lineHeight: '1.12', letterSpacing: '-0.025em', fontWeight: '500' }],
        quote: ['clamp(1.5rem, 1.2rem + 1.4vw, 2.25rem)', { lineHeight: '1.3', letterSpacing: '-0.01em' }],
        title: ['clamp(1.375rem, 1.25rem + 0.5vw, 1.625rem)', { lineHeight: '1.3', letterSpacing: '-0.01em', fontWeight: '600' }],
        lead: ['clamp(1.125rem, 1.05rem + 0.4vw, 1.3125rem)', { lineHeight: '1.6' }],
        body: ['1.125rem', { lineHeight: '1.6' }],
        small: ['1rem', { lineHeight: '1.5' }],
      },
      transitionDuration: {
        'state-change': '150ms',
        'surface-enter': '300ms',
        'orbit-slow': '28000ms',
      },
      transitionDelay: {
        'state-change': '0ms',
        'surface-enter': '0ms',
        'orbit-slow': '0ms',
      },
      transitionTimingFunction: {
        'state-change': 'ease-out',
        'surface-enter': 'cubic-bezier(0.2, 0, 0, 1)',
        'orbit-slow': 'linear',
      },
    },
  },
  plugins: [forms],
} satisfies Config;
