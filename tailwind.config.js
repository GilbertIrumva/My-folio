/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#174C3C',
          dark: '#10382C',
          light: '#235F4C',
          surface: '#EEF3F0',
        },
        secondary: {
          DEFAULT: '#4F6C56',
          dark: '#3B5542',
          light: '#8DA693',
          surface: '#F1F5F2',
        },
        accent: {
          DEFAULT: '#D8A94E',
          hover: '#C2943A',
          light: '#F8F1E1',
          surface: '#FAF4E8',
        },
        cream: {
          DEFAULT: '#F7F6F0',
          50: '#FCFCF9',
          100: '#F7F6F0',
          200: '#EFECE2',
          300: '#E5E2D4',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          card: '#FFFFFF',
          muted: '#F4F2EA',
        },
        ink: {
          DEFAULT: '#242B27',
          primary: '#242B27',
          secondary: '#68716A',
          muted: '#8A948C',
          subtle: '#B3B8B4',
        },
        line: {
          subtle: '#E7E5DC',
          medium: '#D8D5C8',
          strong: '#BDB9AA',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'Inter', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
        mono: ['var(--font-mono)', 'JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      maxWidth: {
        container: '1280px',
        editorial: '840px',
      },
      borderRadius: {
        subtle: '4px',
        editorial: '6px',
        card: '10px',
      },
      boxShadow: {
        subtle: '0 1px 2px 0 rgba(36, 43, 39, 0.04)',
        card: '0 2px 8px -2px rgba(36, 43, 39, 0.06), 0 1px 4px -1px rgba(36, 43, 39, 0.03)',
        'card-hover': '0 16px 32px -8px rgba(23, 76, 60, 0.12), 0 4px 12px -2px rgba(36, 43, 39, 0.04)',
        'editorial-elevation': '0 20px 40px -12px rgba(23, 76, 60, 0.15)',
      },
      aspectRatio: {
        'featured': '16 / 10',
        'card': '4 / 3',
      },
    },
  },
  plugins: [],
};
