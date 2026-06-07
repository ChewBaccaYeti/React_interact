/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,js,jsx,ts,tsx}'],
  darkMode: 'media',
  theme: {
    extend: {
      colors: {
        'bg-body': '#0d1117',
        'bg-surface': '#161b22',
        'bg-elevated': '#1c2128',
        'bg-muted': '#21262d',
        accent: '#6366f1',
        'accent-light': '#818cf8',
        'accent-dim': '#4338ca',
        'text-primary': '#e6edf3',
        'text-secondary': '#8b949e',
        'text-muted': '#484f58',
        border: '#30363d',
      },
    },
  },
  plugins: [],
};
