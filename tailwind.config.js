/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#0B1E3D', 2: '#132B52', 3: '#1c355f' },
        red: { DEFAULT: '#B7202E', 2: '#8F1522' },
        royal: { DEFAULT: '#2E378D', 2: '#232B6E' },
        gold: { DEFAULT: '#C6A05C', light: '#DCC08A' },
        cream: '#FAF8F4',
        paper: '#F3F1EC',
        ink: '#1B1E24',
        slate: { DEFAULT: '#5C6270' },
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        body: ['Manrope', 'sans-serif'],
      },
      boxShadow: {
        lux: '0 30px 60px -20px rgba(11,30,61,0.25)',
        'lux-sm': '0 20px 45px -30px rgba(11,30,61,0.35)',
      },
      backgroundImage: {
        'red-gradient': 'linear-gradient(120deg, #B7202E 0%, #8F1522 55%, #6f0f1a 100%)',
      },
      transitionTimingFunction: {
        lux: 'cubic-bezier(.22,1,.36,1)',
      },
      maxWidth: {
        container: '1240px',
      },
      keyframes: {
        'ping-slow': {
          '0%': { transform: 'scale(1)', opacity: '0.6' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
      },
      animation: {
        'ping-slow': 'ping-slow 2.4s ease-out infinite',
      },
    },
  },
  plugins: [],
}
