import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "node:path";

const ENTRADAS = {
  baseline: "baseline.html",
  mui: "mui.html",
  tailwind: "tailwind.html",
  chakra: "chakra.html",
};

export default defineConfig(({ command, mode }) => {
  const config = {
    plugins: [react(), tailwindcss()],
  };

  if (command === "build") {
    const entrada = ENTRADAS[mode];
    if (!entrada) {
      throw new Error(
        `Use um dos modos: ${Object.keys(ENTRADAS).join(", ")} (ex.: npm run build:mui)`
      );
    }
    config.build = {
      outDir: `dist/${mode}`,
      emptyOutDir: true,
      chunkSizeWarningLimit: 1000,
      rollupOptions: { input: resolve(import.meta.dirname, entrada) },
    };
  }

  return config;
});
