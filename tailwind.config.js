import defaultTheme from 'tailwindcss/defaultTheme'

export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#00685f',
        'primary-container': '#008378',
        'on-primary': '#ffffff',
        secondary: '#006591',
        'secondary-container': '#39b8fd',
        'on-secondary': '#ffffff',
        accent: '#825100',
        'accent-container': '#a36700',
        'on-cta': '#ffffff',
        'on-primary-container': '#f4fffc',
        surface: '#f9f9ff',
        'surface-low': '#f0f3ff',
        'surface-high': '#dee8ff',
        'surface-bright': '#ffffff',
        'on-surface': '#111c2d',
        'on-surface-variant': '#3d4947',
        outline: '#6d7a77',
      },
      boxShadow: {
        soft: '0 20px 60px rgba(0, 104, 95, 0.08)',
      },
      borderRadius: {
        '2xl': '1.5rem',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      maxWidth: {
        'container-max': '1200px',
      },
      spacing: {
        gutter: '24px',
        'section-gap': '80px',
      },
    },
  },
  plugins: [],
}
