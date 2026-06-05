/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display:  ['"Cormorant Garamond"', 'serif'],
        headline: ['"Syne"', 'sans-serif'],
        body:     ['"Outfit"', 'sans-serif'],
        mono:     ['"Fira Code"', 'monospace'],
      },
      colors: {
        ink:   { 50:'#faf9f7', 100:'#f3f0ea', 200:'#e5dfd4', 300:'#ccc2b0', 400:'#a89880', 500:'#8a7560', 600:'#6e5c47', 700:'#564637', 800:'#3a2e24', 900:'#221b14', 950:'#120e0a' },
        gold:  { 300:'#f5d87a', 400:'#e8c14a', 500:'#d4a017', 600:'#b8880f', 700:'#8a6309', 800:'#5c4006', 900:'#2e1e02' },
        volt:  { 400:'#7fff6e', 500:'#4ddb3c', 600:'#30b827' },
        cream: '#faf8f3',
      },
      animation: {
        'fade-up':    'fadeUp 0.8s cubic-bezier(0.16,1,0.3,1) both',
        'fade-in':    'fadeIn 0.6s ease both',
        'drift':      'drift 20s ease-in-out infinite',
        'marquee':    'marquee 28s linear infinite',
        'glow-gold':  'glowGold 3s ease-in-out infinite alternate',
        'line-grow':  'lineGrow 1.2s cubic-bezier(0.16,1,0.3,1) both',
      },
      keyframes: {
        fadeUp:   { '0%':{ opacity:0, transform:'translateY(40px)' }, '100%':{ opacity:1, transform:'translateY(0)' } },
        fadeIn:   { '0%':{ opacity:0 }, '100%':{ opacity:1 } },
        drift:    { '0%,100%':{ transform:'translate(0,0) rotate(0deg)' }, '33%':{ transform:'translate(30px,-20px) rotate(1deg)' }, '66%':{ transform:'translate(-20px,15px) rotate(-1deg)' } },
        marquee:  { '0%':{ transform:'translateX(0)' }, '100%':{ transform:'translateX(-50%)' } },
        glowGold: { '0%':{ boxShadow:'0 0 8px #d4a01733' }, '100%':{ boxShadow:'0 0 32px #d4a01766, 0 0 60px #d4a01722' } },
        lineGrow: { '0%':{ transform:'scaleX(0)', transformOrigin:'left' }, '100%':{ transform:'scaleX(1)', transformOrigin:'left' } },
      },
    },
  },
  plugins: [],
}
