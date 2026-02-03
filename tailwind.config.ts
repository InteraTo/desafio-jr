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
        // Cores baseadas na paleta da imagem
        brand: {
          dark: "#020617",    // Fundo profundo
          card: "#0f172a80",  // Slate 900 com 50% opacidade
          border: "#1e293b",  // Slate 800 para bordas finas
          accent: "#0ea5e9",  // Azul brilhante do botão "Cadastrar"
        }
      },
      backgroundImage: {
        'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))',
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
};
export default config;