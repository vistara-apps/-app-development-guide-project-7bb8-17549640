
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsla(210, 36%, 96%, 1)',
        accent: 'hsla(260, 100%, 60%, 1)',
        primary: 'hsla(210, 100%, 50%, 1)',
        surface: 'hsla(0, 0%, 100%, 1)',
        text: {
          primary: 'hsla(210, 35%, 35%, 1)',
          secondary: 'hsla(210, 35%, 60%, 1)',
        },
        border: 'hsla(210, 35%, 90%, 1)',
      },
      borderRadius: {
        lg: '12px',
        md: '8px',
        sm: '4px',
      },
      spacing: {
        sm: '4px',
        md: '8px',
        lg: '16px',
        xl: '24px',
      },
      boxShadow: {
        card: '0px 4px 12px hsla(0, 0%, 0%, 0.08)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 200ms ease-in-out',
        'slide-up': 'slideUp 200ms ease-in-out',
      },
    },
  },
  plugins: [],
}
