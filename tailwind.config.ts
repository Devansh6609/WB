import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'whatsapp-green': '#25D366',
        'whatsapp-blue': '#34B7F1',
        'message-out': '#DCF8C6',
        'message-in': '#FFFFFF',
        'panel-header': '#F0F2F5',
        'border-gray': '#E0E0E0',
        'active-chat': '#E9F5FF',
      }
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
