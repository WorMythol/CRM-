/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      colors: {
        app: {
          bg:      'var(--app-bg)',
          card:    'var(--app-card)',
          hover:   'var(--app-hover)',
          border:  'var(--app-border)',
          text:    'var(--app-text)',
          text2:   'var(--app-text2)',
          muted:   'var(--app-muted)',
          dim:     'var(--app-dim)',
          input:   'var(--app-input)',
        },
      },
    },
  },
  plugins: [],
};
