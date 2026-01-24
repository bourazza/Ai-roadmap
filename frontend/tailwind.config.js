/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./index.html"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8'
        },
        success: {
          500: '#10b981'
        },
        warning: {
          500: '#f59e0b'
        },
        background: '#f8f9fb'
      },
      fontSize: {
        'h1': ['2.5rem', { lineHeight: '1.2', fontWeight: '600' }],
        'h2': ['1.5rem', { lineHeight: '1.3', fontWeight: '600' }],
        'h3': ['1.25rem', { lineHeight: '1.4', fontWeight: '500' }],
        'body': ['1rem', { lineHeight: '1.6', fontWeight: '400' }],
        'caption': ['0.9rem', { lineHeight: '1.4', fontWeight: '400' }]
      },
      spacing: {
        'component': '1rem',    // 16px
        'section': '2rem',      // 32px
        'page-mobile': '1rem',  // 16px
        'page-desktop': '2rem'  // 32px
      },
      borderRadius: {
        'card': '16px',
        'button': '12px'
      },
      minHeight: {
        'touch': '44px'
      },
      minWidth: {
        'touch': '44px'
      }
    }
  },
  plugins: []
}