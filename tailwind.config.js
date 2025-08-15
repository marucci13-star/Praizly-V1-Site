/**
 * Tailwind CSS configuration for the Praizly landing page.  
 *  
 * The design spec provided by the user defines a dark colour palette with
 * bright accent colours. Those values are surfaced here under the `brand`
 * namespace so components can reference colours semantically (e.g. `bg-brand-bg`)
 * instead of hard‑coding hex values.  
 *  
 * Content globs include both pages and the components directory to ensure
 * unused styles are purged correctly during a production build.  
 */
module.exports = {
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#0B1220',
          card: '#0F172A',
          muted: '#94A3B8',
          text: '#E2E8F0',
          accent: '#60A5FA',
          success: '#34D399',
          warning: '#F59E0B',
          border: 'rgba(148,163,184,0.15)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px rgba(2,6,23,0.35)',
      },
      borderRadius: {
        lg: '1rem',
        xl: '1.25rem',
        '2xl': '1.5rem',
      },
    },
  },
  plugins: [],
};