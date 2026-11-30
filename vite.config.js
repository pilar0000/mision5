// Importamos la configuración de Vite.
import { defineConfig } from "vite";

// Plugin necesario para trabajar con React.
import react from "@vitejs/plugin-react";

// Plugin oficial de Tailwind CSS v4.
import tailwindcss from "@tailwindcss/vite";

// Registramos ambos plugins para que Vite
// pueda trabajar con React y Tailwind.
export default defineConfig({
  plugins: [
    react(),
    tailwindcss()
  ]
});