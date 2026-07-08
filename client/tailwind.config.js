export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui']
      },
      colors: {
        leaf: {
          50: '#f3fbf2',
          100: '#dff5dc',
          500: '#31a354',
          700: '#1b6d35',
          900: '#0f3d24'
        },
        soil: '#8a5a2b',
        harvest: '#f0b429'
      },
      boxShadow: {
        glow: '0 24px 80px rgba(49, 163, 84, 0.18)'
      }
    }
  },
  plugins: []
};
