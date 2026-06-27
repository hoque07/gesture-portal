/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Inter', 'ui-sans-serif', 'system-ui'],
        body: ['Inter', 'ui-sans-serif', 'system-ui']
      },
      boxShadow: {
        glow: '0 0 30px rgba(34, 211, 238, 0.35)',
        'glow-strong': '0 0 60px rgba(34, 211, 238, 0.55)'
      },
      backgroundImage: {
        'portal-grid': 'linear-gradient(rgba(34,211,238,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.08) 1px, transparent 1px)'
      }
    }
  },
  plugins: []
};
