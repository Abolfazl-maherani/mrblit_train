
import type { Config } from 'tailwindcss'
import daisyui from 'daisyui'

export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],

  safelist: [
    {
      pattern:
        /^(bg|text|border)-(primary|secondary|success|error|warning|info|black)(\/\d+)?$|^text-(left|right)$/,
    },
  ],

  theme: {
    container: {
      center: true,
      padding: '0',
      screens: {
        xl: '1200px',
      },
    },

    extend: {
      screens: {
        xl: '1200px',
      },

      fontFamily: {
        sans: ['Yekan Bakh', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },

      colors: {
        brand: {
          DEFAULT: '#25AFFB',
          dark: '#0F84FA',
          light: '#BEE0FD',
        },
      },
    },
  },

  plugins: [daisyui],

  daisyui: {
    themes: [
      {
        light: {
          primary: '#0F84FA',
          'primary-content': '#FFFFFF',

          secondary: '#FFDA73',
          'secondary-content': '#735A16',

          accent: '#25AFFB',
          'accent-content': '#FFFFFF',

          neutral: '#242C40',
          'neutral-content': '#FFFFFF',

          'base-100': '#FFFFFF',
          'base-200': '#EFF3F6',
          'base-300': '#DCE4EB',
          'base-content': '#242C40',

          info: '#168BEF',
          'info-content': '#FFFFFF',

          success: '#13C783',
          'success-content': '#FFFFFF',

          warning: '#FFDA73',
          'warning-content': '#735A16',

          error: '#FE4657',
          'error-content': '#FFFFFF',

          '--black': '36, 44, 64',
          '--white': '255, 255, 255',
          '--gray-1': '239, 243, 246',
        },
      },
    ],
  },
} satisfies Config
