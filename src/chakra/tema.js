import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

const config = defineConfig({
  theme: {
    tokens: {
      fonts: {
        heading: { value: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif' },
        body: { value: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif' },
      },
      colors: {
        noite: { value: "#0f172a" },
        marca: {
          50: { value: "#eff6ff" },
          100: { value: "#dbeafe" },
          200: { value: "#bfdbfe" },
          500: { value: "#3b82f6" },
          600: { value: "#2563eb" },
          700: { value: "#1d4ed8" },
          900: { value: "#1e3a8a" },
        },
      },
    },
    semanticTokens: {
      colors: {
        marca: {
          solid: { value: "{colors.marca.600}" },
          contrast: { value: "white" },
          fg: { value: "{colors.marca.700}" },
          muted: { value: "{colors.marca.100}" },
          subtle: { value: "{colors.marca.50}" },
          emphasized: { value: "{colors.marca.200}" },
          focusRing: { value: "{colors.marca.500}" },
        },
      },
    },
  },
});

export const sistema = createSystem(defaultConfig, config);
