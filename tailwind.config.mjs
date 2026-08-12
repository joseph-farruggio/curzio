/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: '#f7f5f0',
          warm: '#f0ebe3',
          deep: '#e5dfd4',
        },
        ink: {
          DEFAULT: '#1a2420',
          soft: '#3a4540',
          muted: '#5c6661',
        },
        flag: {
          green: '#006B3A',
          'green-dark': '#00512C',
          'green-soft': '#E8F2EC',
          red: '#C8102E',
          'red-soft': '#F9E8EB',
        },
        cream: {
          DEFAULT: '#fffdf9',
          soft: '#fbf8f3',
        },
        gold: {
          DEFAULT: '#8a7349',
          light: '#b5a078',
          soft: '#efe8d8',
        },
        // legacy aliases kept so lesson pages keep working during transition
        parchment: {
          DEFAULT: '#f7f5f0',
          dark: '#f0ebe3',
          deep: '#e5dfd4',
        },
        terracotta: {
          DEFAULT: '#C8102E',
          light: '#e04a5c',
          dark: '#9e0c24',
        },
        olive: {
          DEFAULT: '#006B3A',
          light: '#2a8f58',
          dark: '#00512C',
        },
        wine: {
          DEFAULT: '#3d4f46',
          light: '#5a6b62',
        },
        lake: {
          DEFAULT: '#2f5c4a',
          light: '#4a7a66',
          mist: '#d4e8de',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        body: ['"Source Serif 4"', 'Georgia', 'serif'],
        ui: ['"Source Sans 3"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        body: ['1.125rem', { lineHeight: '1.75' }],
        lead: ['1.25rem', { lineHeight: '1.65' }],
      },
      boxShadow: {
        flag: '0 1px 2px rgba(26, 36, 32, 0.08), 0 4px 12px rgba(26, 36, 32, 0.06)',
        soft: '0 1px 0 rgba(26, 36, 32, 0.04), 0 12px 32px rgba(26, 36, 32, 0.05)',
        card: '0 1px 0 rgba(26, 36, 32, 0.04), 0 8px 28px rgba(26, 36, 32, 0.05)',
        frame: 'inset 0 0 0 1px rgba(138, 115, 73, 0.2), 0 8px 32px rgba(26, 36, 32, 0.05)',
      },
      backgroundImage: {
        linen:
          'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\' opacity=\'0.035\'/%3E%3C/svg%3E")',
        'hero-wash':
          'radial-gradient(ellipse 90% 70% at 15% 20%, rgba(0,107,58,0.08), transparent 55%), radial-gradient(ellipse 70% 50% at 90% 10%, rgba(200,16,46,0.05), transparent 45%), linear-gradient(165deg, #f0ebe3 0%, #f7f5f0 45%, #fffdf9 100%)',
      },
      maxWidth: {
        measure: '40rem',
        site: '66rem',
      },
    },
  },
  plugins: [],
};
