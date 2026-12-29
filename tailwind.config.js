/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#10263B',
        'navy-deep': '#0A1B2B',
        ivory: '#F8F8F5',
        gold: '#D6B46A',
        'gold-soft': '#E8D6AE',
        ink: '#202A32',
        muted: '#78818A',
        line: '#E4E5E1',
      },
      fontFamily: {
        sans: ['Inter Variable', 'Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        eyebrow: '0.22em',
      },
      boxShadow: {
        card: '0 1px 2px rgba(16,38,59,0.04), 0 12px 32px -18px rgba(16,38,59,0.22)',
        float: '0 18px 50px -22px rgba(16,38,59,0.35), 0 2px 8px rgba(16,38,59,0.06)',
        lift: '0 24px 60px -28px rgba(16,38,59,0.45)',
      },
      borderRadius: {
        card: '14px',
      },
      maxWidth: {
        shell: '1360px',
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(14px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'scale-in': {
          from: { opacity: '0', transform: 'scale(0.97)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.22,1,0.36,1) both',
        'fade-in': 'fade-in 0.5s ease-out both',
        'scale-in': 'scale-in 0.35s cubic-bezier(0.22,1,0.36,1) both',
      },
    },
  },
  plugins: [],
};
