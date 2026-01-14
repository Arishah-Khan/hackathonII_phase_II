import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          background: '#000000',
          surface: '#0f0f0f',
          primary: '#00ffff', // cyan
          accent: '#ff0000',  // red
          warning: '#ff7700'  // orange
        }
      },
    },
  },
  plugins: [],
}
export default config