/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/context/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // ── All colours reference CSS variables so they switch with [data-theme] ──
        primary:      'var(--color-primary)',
        secondary:    'var(--color-secondary)',
        surface:      'var(--color-surface)',
        'surface-2':  'var(--color-surface-2)',
        accent:       'var(--color-accent)',
        'accent-2':   'var(--color-accent-2)',
        foreground:   'var(--color-foreground)',
        muted:        'var(--color-muted)',
        success:      'var(--color-success)',
        danger:       'var(--color-danger)',
        warning:      'var(--color-warning)',
        border:       'var(--color-border)',
        'border-subtle': 'var(--color-border-subtle)',
      },
      fontFamily: {
        display:     ['Manrope', 'sans-serif'],
        body:        ['DM Sans', 'sans-serif'],
        'mono-code': ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        '8xl':  ['6rem',  { lineHeight: '1' }],
        '9xl':  ['8rem',  { lineHeight: '0.9' }],
        '10xl': ['10rem', { lineHeight: '0.85' }],
      },
      borderRadius: {
        card: '16px',
        btn:  '12px',
      },
      maxWidth: {
        container: '1400px',
      },
      animation: {
        'float':          'float-gentle 3s ease-in-out infinite',
        'float-2':        'float-gentle-2 4s ease-in-out infinite 0.5s',
        'sys-scan':       'sys-scan 10s linear infinite',
        'pulse-glow':     'pulse-glow 2s ease-in-out infinite',
        'blink':          'blink-cursor 1s step-end infinite',
        'marquee-left':   'marquee-left 40s linear infinite',
        'marquee-right':  'marquee-right 40s linear infinite',
        'glow-pulse':     'glow-pulse 3s ease-in-out infinite',
        'spin-slow':      'spin-slow 20s linear infinite',
        'gradient-shift': 'gradient-shift 4s linear infinite',
      },
      keyframes: {
        'float-gentle': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':       { transform: 'translateY(-8px)' },
        },
        'float-gentle-2': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%':       { transform: 'translateY(-6px) rotate(1deg)' },
        },
        'sys-scan': {
          '0%':   { top: '-10%', opacity: '0' },
          '20%':  { opacity: '1' },
          '80%':  { opacity: '1' },
          '100%': { top: '110%', opacity: '0' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.5', transform: 'scale(1)' },
          '50%':       { opacity: '1',   transform: 'scale(1.15)' },
        },
        'blink-cursor': {
          '0%, 100%': { opacity: '1' },
          '50%':       { opacity: '0' },
        },
        'marquee-left': {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-right': {
          '0%':   { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        },
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0, 212, 255, 0.2)' },
          '50%':       { boxShadow: '0 0 40px rgba(0, 212, 255, 0.5), 0 0 80px rgba(0, 212, 255, 0.15)' },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to:   { transform: 'rotate(360deg)' },
        },
        'gradient-shift': {
          '0%':   { backgroundPosition: '0% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      },
      backgroundImage: {
        'grid-pattern': 'radial-gradient(var(--color-border) 1px, transparent 1px)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};