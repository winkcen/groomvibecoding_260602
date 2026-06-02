/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#F8F5F2',
          light: '#FBFBFA',
          dark: '#F0ECE6',
        },
        milktea: {
          light: '#FCF8F5',
          DEFAULT: '#E8D8D0',
          dark: '#D0B8AC',
          deep: '#8A7A71',
        },
        matcha: {
          light: '#EAF0E6',
          DEFAULT: '#7A9A60',
          dark: '#4E6A39',
          deep: '#364B27',
        },
        satiety: {
          DEFAULT: '#E69F66', // warm carrot/biscuit orange
          bg: '#FDF2E9',
        },
        satisfaction: {
          DEFAULT: '#D4A373', // honey/star gold
          bg: '#FEF8F0',
        },
        accent: {
          coral: '#E78878',
          sky: '#A8DADC',
          lavender: '#E1D5E7',
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Quicksand', 'Gaegu', 'sans-serif'],
        hand: ['Gaegu', 'cursive'],
        title: ['Quicksand', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(122, 154, 96, 0.08)',
        'premium': '0 8px 30px rgb(0 0 0 / 0.03), 0 1px 2px rgb(0 0 0 / 0.02)',
        'milky': '0 10px 25px -5px rgba(138, 122, 113, 0.12), 0 8px 10px -6px rgba(138, 122, 113, 0.1)',
      },
      animation: {
        'bounce-slow': 'bounce 2.5s infinite',
        'pulse-subtle': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
        'blob-1': 'float-blob-1 22s infinite ease-in-out',
        'blob-2': 'float-blob-2 28s infinite ease-in-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        'float-blob-1': {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(35px, -50px) scale(1.08)' },
          '66%': { transform: 'translate(-25px, 25px) scale(0.96)' },
        },
        'float-blob-2': {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '50%': { transform: 'translate(-40px, 40px) scale(1.12)' },
        }
      }
    },
  },
  plugins: [],
}

