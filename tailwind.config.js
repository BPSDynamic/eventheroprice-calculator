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
        primary: {
          50: '#f8f9ff',
          100: '#e3e8f7',
          500: '#3498db',
          600: '#2c3e50',
          700: '#2c3e50',
        },
        success: {
          500: '#27ae60',
          600: '#2ecc71',
        },
        warning: {
          500: '#f39c12',
          600: '#e67e22',
        },
        danger: {
          500: '#e74c3c',
        },
      },
      fontFamily: {
        sans: ['Segoe UI', 'Tahoma', 'Geneva', 'Verdana', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
