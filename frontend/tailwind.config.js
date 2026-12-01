/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Handcrafted CareerOne Color System
        canvas: {
          DEFAULT: '#F7F6F2', // Warm Ivory
          card: '#FFFFFF',    // Soft White
          border: '#E7E5DF',  // Light Warm Grey
        },
        navy: {
          DEFAULT: '#243447', // Deep Navy
          50: '#F2F5F8',
          100: '#E1E7EE',
          200: '#C3CFDD',
          300: '#98ABC1',
          400: '#4A627F',
          500: '#34475E',
          600: '#2A3A4D',
          700: '#243447',
          800: '#1D2A3A',
          900: '#141E2A',
        },
        teal: {
          DEFAULT: '#39796F', // Muted Teal
          50: '#F0F7F6',
          100: '#DCEEED',
          200: '#B9DDDA',
          300: '#86C4BE',
          400: '#5BA9A1',
          500: '#39796F',
          600: '#2F645C',
          700: '#254E48',
          800: '#1B3834',
        },
        terracotta: {
          DEFAULT: '#D58B70', // Soft Terracotta
          50: '#FAF3F0',
          100: '#F5E5DF',
          200: '#EBCBBE',
          300: '#DEAE9B',
          400: '#D58B70',
          500: '#C27357',
          600: '#A45940',
        },
        charcoal: {
          DEFAULT: '#252B32', // Primary Text
          muted: '#737B83',   // Secondary Text
        },
        warmgrey: {
          border: '#E7E5DF',
          surface: '#F1EFEA',
        },
        careerone: {
          primary: '#243447',
          secondary: '#39796F',
          accent: '#D58B70',
          canvas: '#F7F6F2',
          card: '#FFFFFF',
          text: '#252B32',
          muted: '#737B83',
          border: '#E7E5DF',
          success: '#16A34A',
          warning: '#F59E0B',
          danger: '#DC2626',
        },
        // Backward-compatibility aliases mapped to handcrafted palette
        brand: {
          navy: {
            950: '#141E2A',
            900: '#1D2A3A',
            800: '#243447',
            700: '#2A3A4D',
            600: '#34475E',
          },
          electric: {
            50: '#F2F5F8',
            100: '#E1E7EE',
            400: '#4A627F',
            500: '#243447',
            600: '#1D2A3A',
            700: '#141E2A',
          },
          violet: {
            50: '#F0F7F6',
            100: '#DCEEED',
            400: '#5BA9A1',
            500: '#39796F',
            600: '#2F645C',
            700: '#254E48',
          },
          cyan: {
            300: '#B9DDDA',
            400: '#5BA9A1',
            500: '#39796F',
            600: '#2F645C',
          },
        },
      },
      fontFamily: {
        sans: ['Inter', 'Manrope', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        heading: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'button': '8px',
        'card': '12px',
      },
      boxShadow: {
        'subtle': '0 1px 2px 0 rgba(36, 52, 71, 0.04)',
        'card': '0 2px 6px -1px rgba(36, 52, 71, 0.06), 0 1px 3px -1px rgba(36, 52, 71, 0.04)',
        'dropdown': '0 8px 20px -3px rgba(36, 52, 71, 0.08)',
        'card-subtle': '0 1px 3px 0 rgba(36, 52, 71, 0.04)',
        'card-elevated': '0 4px 12px -2px rgba(36, 52, 71, 0.06)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'scale(0.97)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'shake': {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%': { transform: 'translateX(-6px)' },
          '40%': { transform: 'translateX(6px)' },
          '60%': { transform: 'translateX(-4px)' },
          '80%': { transform: 'translateX(4px)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.18s ease-out',
        'shake': 'shake 0.35s ease-in-out',
      },
    },
  },
  plugins: [],
}
