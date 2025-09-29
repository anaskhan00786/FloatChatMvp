module.exports = {
  content: ["./pages/*.{html,js}", "./index.html", "./js/*.js", "./components/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Deep ocean authority, scientific credibility
        primary: {
          DEFAULT: "#0B4F6C", // primary-700
          50: "#F0F8FB", // primary-50
          100: "#E1F1F7", // primary-100
          200: "#C3E3EF", // primary-200
          300: "#94CCE1", // primary-300
          400: "#5EAECF", // primary-400
          500: "#3B8FB8", // primary-500
          600: "#2E86AB", // primary-600
          700: "#0B4F6C", // primary-700
          800: "#0A4460", // primary-800
          900: "#083A54", // primary-900
        },
        // Secondary Colors - Active data elements, interactive states
        secondary: {
          DEFAULT: "#2E86AB", // secondary-500
          50: "#F0F7FB", // secondary-50
          100: "#E1EFF7", // secondary-100
          200: "#C3DFEF", // secondary-200
          300: "#94C7E1", // secondary-300
          400: "#5EA8CF", // secondary-400
          500: "#2E86AB", // secondary-500
          600: "#267399", // secondary-600
          700: "#1F6087", // secondary-700
          800: "#1A5275", // secondary-800
          900: "#164463", // secondary-900
        },
        // Accent Colors - Discovery moments, important insights
        accent: {
          DEFAULT: "#F18F01", // accent-600
          50: "#FEF7EC", // accent-50
          100: "#FDEFD9", // accent-100
          200: "#FBDFB3", // accent-200
          300: "#F9CF8D", // accent-300
          400: "#F7BF67", // accent-400
          500: "#F5AF41", // accent-500
          600: "#F18F01", // accent-600
          700: "#D97706", // accent-700
          800: "#B45309", // accent-800
          900: "#92400E", // accent-900
        },
        // Background Colors
        background: "#FBFBFB", // Clean data canvas, reduces eye strain
        surface: "#F5F7FA", // Subtle panel separation, gentle depth
        
        // Text Colors
        text: {
          primary: "#1A2332", // Extended reading comfort, professional clarity
          secondary: "#5A6B7D", // Supporting information, clear hierarchy
        },
        
        // Status Colors
        success: {
          DEFAULT: "#059669", // success-600
          50: "#ECFDF5", // success-50
          100: "#D1FAE5", // success-100
          200: "#A7F3D0", // success-200
          300: "#6EE7B7", // success-300
          400: "#34D399", // success-400
          500: "#10B981", // success-500
          600: "#059669", // success-600
          700: "#047857", // success-700
          800: "#065F46", // success-800
          900: "#064E3B", // success-900
        },
        warning: {
          DEFAULT: "#D97706", // warning-600
          50: "#FFFBEB", // warning-50
          100: "#FEF3C7", // warning-100
          200: "#FDE68A", // warning-200
          300: "#FCD34D", // warning-300
          400: "#FBBF24", // warning-400
          500: "#F59E0B", // warning-500
          600: "#D97706", // warning-600
          700: "#B45309", // warning-700
          800: "#92400E", // warning-800
          900: "#78350F", // warning-900
        },
        error: {
          DEFAULT: "#DC2626", // error-600
          50: "#FEF2F2", // error-50
          100: "#FEE2E2", // error-100
          200: "#FECACA", // error-200
          300: "#FCA5A5", // error-300
          400: "#F87171", // error-400
          500: "#EF4444", // error-500
          600: "#DC2626", // error-600
          700: "#B91C1C", // error-700
          800: "#991B1B", // error-800
          900: "#7F1D1D", // error-900
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Modern scientific clarity
        mono: ['JetBrains Mono', 'monospace'], // Technical precision
        inter: ['Inter', 'sans-serif'], // Consistent system font
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
      },
      boxShadow: {
        'soft': '0 4px 12px rgba(11, 79, 108, 0.08)', // Subtle depth for floating panels
        'medium': '0 8px 24px rgba(11, 79, 108, 0.12)', // Enhanced separation
        'large': '0 16px 48px rgba(11, 79, 108, 0.16)', // Strong emphasis
      },
      borderRadius: {
        'sm': '4px',
        'DEFAULT': '6px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      animation: {
        'fade-in': 'fadeIn 300ms ease-in-out',
        'slide-up': 'slideUp 300ms cubic-bezier(0.4, 0, 0.2, 1)',
        'pulse-soft': 'pulseSoft 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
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
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
      },
      transitionTimingFunction: {
        'scientific': 'cubic-bezier(0.4, 0, 0.2, 1)', // Natural easing for scientific interfaces
      },
      transitionDuration: {
        '300': '300ms', // Standard scientific transition duration
      },
    },
  },
  plugins: [],
}