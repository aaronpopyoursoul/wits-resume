/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // 單一強調色（emerald 系），凸顯技術專注感
        accent: {
          DEFAULT: '#10b981',
          soft: '#34d399',
          dim: '#059669',
        },
      },
      fontFamily: {
        sans: [
          '"Inter"',
          '"Noto Sans TC"',
          'system-ui',
          '-apple-system',
          '"PingFang TC"',
          '"Microsoft JhengHei"',
          'sans-serif',
        ],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      maxWidth: {
        content: '64rem',
      },
    },
  },
  plugins: [],
}
