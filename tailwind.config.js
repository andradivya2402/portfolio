/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        ink: {
          DEFAULT: '#11161D',
          soft: '#171F29',
          card: '#1C2632',
        },
        cyanx: {
          DEFAULT: '#28C7D9',
          dim: '#1AA6B6',
        },
        blux: {
          DEFAULT: '#668BFF',
        },
        txt: {
          primary: '#F4F7FA',
          secondary: '#A5B0BE',
        },
        stroke: {
          DEFAULT: '#303C49',
        },
      },
      boxShadow: {
        card: '0 1px 0 rgba(244,247,250,0.03) inset, 0 8px 24px -12px rgba(0,0,0,0.5)',
        'cyan-glow': '0 0 0 1px rgba(40,199,217,0.35), 0 8px 30px -10px rgba(40,199,217,0.25)',
      },
    },
  },
  plugins: [],
};
