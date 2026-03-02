import type { Config } from 'tailwindcss';
import sharedConfig from '@ljb/config/tailwind';

const config: Config = {
  presets: [sharedConfig],
  content: ['./src/**/*.{ts,tsx}', '../../packages/ui/src/**/*.{ts,tsx}'],
  plugins: [require('tailwindcss-animate')],
};

export default config;
