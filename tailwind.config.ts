import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        void: '#050508',
        'fg-primary': '#ededf0',
        'fg-muted': '#8a8a98',
        'fg-subtle': '#4f4f60',
        'accent-violet': '#8b5cf6',
        'accent-cyan': '#38bdf8',
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      letterSpacing: {
        'ultra-wide': '0.3em',
        'tight-display': '-0.04em',
      },
    },
  },
  plugins: [],
};

export default config;