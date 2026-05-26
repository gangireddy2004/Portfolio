export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        surface: '#0f172a',
        card: '#1e293b',
        accent: '#06b6d4',
        accent2: '#10b981',
        glass: 'rgba(15, 23, 42, 0.72)',
      },
      boxShadow: {
        glow: '0 25px 50px rgba(2, 12, 27, 0.4)',
      },
    },
  },
  plugins: [],
};
