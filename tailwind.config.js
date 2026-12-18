/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0A0F1D',        // page background (deep navy)
        charcoal: '#111827',   // alternate section background
        raised: '#161E2E',     // card surface
        line: '#243047',       // borders
        fg: '#E5EAF3',         // primary text
        mute: '#8C98AE',       // secondary text
        accent: { DEFAULT: '#6EA6FF', deep: '#3E72D6' },
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Instrument Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
