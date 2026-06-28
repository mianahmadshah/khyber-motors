/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html','./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        suzuki: {
          red:        '#E31837',
          'red-dark': '#B8122C',
          blue:       '#003087',
          'blue-mid': '#0046C0',
          'blue-light':'#1A6FD4',
          silver:     '#C8D0DC',
          dark:       '#08090F',
          darker:     '#04050A',
          gray:       '#111827',
          'gray-2':   '#1F2937',
        },
      },
      fontFamily: {
        montserrat: ['Montserrat','sans-serif'],
        poppins:    ['Poppins','sans-serif'],
        orbitron:   ['Orbitron','monospace'],
      },
      animation: {
        'float':      'float 4s ease-in-out infinite',
        'pulse-red':  'pulseRed 2s ease-in-out infinite',
        'shimmer':    'shimmer 2s linear infinite',
        'spin-slow':  'spin 8s linear infinite',
      },
      keyframes: {
        float:    { '0%,100%':{ transform:'translateY(0)' },'50%':{ transform:'translateY(-14px)' } },
        pulseRed: { '0%,100%':{ boxShadow:'0 0 20px rgba(227,24,55,0.3)' },'50%':{ boxShadow:'0 0 50px rgba(227,24,55,0.7)' } },
        shimmer:  { '0%':{ backgroundPosition:'-200% 0' },'100%':{ backgroundPosition:'200% 0' } },
      },
    },
  },
  plugins: [],
};
