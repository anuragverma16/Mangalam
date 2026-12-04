/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#064E3B',
          hover: '#043D2E',
          light: '#f0fdf4',
        },
        gold: '#D4AF37',
        bg: {
          primary: '#FFFFFF',
          secondary: '#F8F8F5',
        },
        text: {
          primary: '#222222',
          secondary: '#6B7280',
        },
        border: '#E5E7EB',
        discount: '#DC2626',
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      fontSize: {
        'hero-lg': ['56px', { lineHeight: '1.2' }],
        'hero-sm': ['34px', { lineHeight: '1.2' }],
        'section-lg': ['32px', { lineHeight: '1.3' }],
        'section-sm': ['26px', { lineHeight: '1.3' }],
        'product-title': ['16px', { lineHeight: '1.5' }],
        'body-md': ['16px', { lineHeight: '1.6' }],
        'body-sm': ['14px', { lineHeight: '1.6' }],
        'nav': ['14px', { lineHeight: '1.5' }],
      },
      spacing: {
        'section-desktop': '48px',
        'section-mobile': '28px',
        'gutter-lg': '64px',
        'gutter-md': '40px',
        'gutter-sm': '16px',
      },
      maxWidth: {
        'content': '1440px',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
      },
      boxShadow: {
        'subtle': '0 1px 2px rgba(0, 0, 0, 0.05)',
        'card': '0 1px 3px rgba(0, 0, 0, 0.1)',
      },
      animation: {
        fadeIn: 'fadeIn 0.3s ease-in',
        slideUp: 'slideUp 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
