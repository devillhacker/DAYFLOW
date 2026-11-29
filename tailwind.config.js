export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    fontFamily: { sans: ['Vazirmatn', 'system-ui', 'sans-serif'], display: ['Vazirmatn', 'sans-serif'], logo: ['Outfit', 'Vazirmatn', 'sans-serif'] },
    colors: {
      ink: { 950: '#07051A', 900: '#0B0820', 800: '#141030', 700: '#1E1946', 600: '#2C2560' },
      line: '#2A2358',
      brand: { DEFAULT: '#7C4DFF', strong: '#9B7BFF' },
      accent: { DEFAULT: '#FFA62B', soft: '#FFA62B22', strong: '#FFC15E' },
      mute: '#A5A1C8', ok: '#6FD6A0', bad: '#FF7A8A',
    },
    borderRadius: { card: '22px' },
    boxShadow: { card: '0 1px 0 #ffffff0a inset, 0 10px 30px -14px #000000cc' },
  } },
}
