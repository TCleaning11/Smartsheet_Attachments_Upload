export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        upper: { DEFAULT: '#3b82f6', light: '#dbeafe' },
        lower: { DEFAULT: '#f97316', light: '#ffedd5' },
      },
    },
  },
  plugins: [],
}
