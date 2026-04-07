export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        neon: '0 0 30px rgba(56, 189, 248, 0.25), 0 0 80px rgba(125, 211, 252, 0.6)',
      },
      backgroundImage: {
        'glow-grid': 'radial-gradient(circle at top left, rgba(56,189,248,0.25), transparent 40%), radial-gradient(circle at bottom right, rgba(236,72,153,0.2), transparent 35%)',
      },
    },
  },
  plugins: [],
}
