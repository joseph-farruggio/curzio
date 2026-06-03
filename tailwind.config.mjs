/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        parchment: {
          DEFAULT: '#f6f0e4',
          dark: '#ebe3d4',
          deep: '#ddd2be',
        },
        ink: {
          DEFAULT: '#2a2218',
          soft: '#4a4034',
          muted: '#6b5f50',
        },
        terracotta: {
          DEFAULT: '#b84a32',
          light: '#d4735c',
          dark: '#8f3825',
        },
        olive: {
          DEFAULT: '#5a6340',
          light: '#7a8558',
          dark: '#424a2e',
        },
        wine: {
          DEFAULT: '#6e3344',
          light: '#8f4a5e',
        },
        lake: {
          DEFAULT: '#3d6673',
          light: '#5a8796',
          mist: '#c8dde3',
        },
        gold: {
          DEFAULT: '#a88454',
          light: '#c4a574',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['Lora', 'Georgia', 'serif'],
      },
      fontSize: {
        body: ['1.125rem', { lineHeight: '1.75' }],
        lead: ['1.3125rem', { lineHeight: '1.65' }],
      },
      boxShadow: {
        frame: 'inset 0 0 0 1px rgba(168, 132, 84, 0.35), 0 8px 32px rgba(42, 34, 24, 0.08)',
        card: '0 2px 0 rgba(168, 132, 84, 0.25), 0 12px 40px rgba(42, 34, 24, 0.06)',
      },
      backgroundImage: {
        grain:
          'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\' opacity=\'0.04\'/%3E%3C/svg%3E")',
      },
    },
  },
  plugins: [],
};
