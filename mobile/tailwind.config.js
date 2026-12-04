/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [require('nativewind/preset')],
  content: ['./App.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F2F2F7', paper: '#FFFFFF',
        ink: { DEFAULT: '#1C1C1E', secondary: '#636366', muted: '#6C6C70' },
        wire: { DEFAULT: '#D1D1D6', hairline: '#E5E5EA', subtle: '#D1D1D6' },
        civic: { blue: '#0066CC', green: '#248A3D', red: '#C9342B', amber: '#956000' },
        background: '#F2F2F7', surface: '#F2F2F7', primary: '#0066CC', secondary: '#0066CC',
        'on-background': '#1C1C1E', 'on-surface': '#1C1C1E', 'on-surface-variant': '#636366',
        'on-primary': '#FFFFFF', 'on-secondary': '#FFFFFF',
        'primary-container': '#EAF3FF', 'on-primary-container': '#004F9E',
        'secondary-container': '#EAF3FF', 'on-secondary-container': '#004F9E',
        'secondary-fixed': '#EAF3FF', 'on-secondary-fixed-variant': '#004F9E',
        'surface-container': '#FFFFFF', 'surface-container-low': '#F9F9FC',
        'surface-container-lowest': '#FFFFFF', 'surface-container-high': '#EDEDF2',
        'surface-container-highest': '#E5E5EA', 'surface-variant': '#EDEDF2',
        'surface-bright': '#FFFFFF', 'surface-dim': '#E5E5EA', 'surface-tint': '#0066CC',
        outline: '#D1D1D6', 'outline-variant': '#E5E5EA',
        error: '#C9342B', 'on-error': '#FFFFFF', 'error-container': '#FFF0EF', 'on-error-container': '#A12622',
        tertiary: '#248A3D', 'tertiary-container': '#EAF6ED', 'on-tertiary': '#FFFFFF',
        'inverse-surface': '#1C1C1E', 'inverse-on-surface': '#F2F2F7', 'inverse-primary': '#80BFFF',
      },
      fontFamily: { display: ['System'], sans: ['System'], mono: ['monospace'] },
      fontSize: { xs: ['13px', '18px'], sm: ['15px', '22px'], base: ['17px', '25px'] },
      spacing: { 'stack-sm': '8px', 'margin-mobile': '20px', unit: '8px', 'stack-lg': '32px', 'stack-md': '16px', gutter: '24px', 'container-max': '680px', 'margin-desktop': '40px' },
      borderRadius: { DEFAULT: '14px', sm: '10px', md: '14px', lg: '18px', xl: '22px', '2xl': '28px', full: '9999px' },
    },
  },
  plugins: [],
};
