/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [require('@commerce/config/tailwind-preset'), require('nativewind/preset')],
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
};
