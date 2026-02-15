/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', '"Space Grotesk"', 'Inter', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          100: '#fff2e6',
          200: '#ffd8ad',
          300: '#ffbe73',
          400: '#ffa73f',
          500: '#ff9217',
          600: '#e8790b',
          700: '#c76607',
        },
      },
      boxShadow: {
        card: '0 20px 60px -25px rgba(0,0,0,0.45)',
      },
      backgroundImage: {
        'hero-gradient':
          'radial-gradient(circle at 20% 20%, rgba(108,99,255,0.25), transparent 35%), radial-gradient(circle at 80% 0%, rgba(45,212,191,0.2), transparent 30%), linear-gradient(135deg, rgba(15,23,42,0.92), rgba(15,23,42,0.96))',
      },
    },
  },
  plugins: [],
};
