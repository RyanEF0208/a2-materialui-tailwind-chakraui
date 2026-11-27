import { createTheme } from "@mui/material/styles";
import { ptBR } from "@mui/material/locale";

export const tema = createTheme(
  {
    palette: {
      primary: { main: "#2563eb" },
      secondary: { main: "#ea580c" },
      background: { default: "#f8fafc" },
      text: { primary: "#0f172a", secondary: "#475569" },
    },
    shape: { borderRadius: 10 },
    typography: {
      fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
      h1: { fontSize: "1.75rem", fontWeight: 700 },
    },
    components: {
      MuiButton: {
        styleOverrides: { root: { textTransform: "none", fontWeight: 600 } },
      },
      MuiTableCell: {
        styleOverrides: {
          head: { fontWeight: 600, color: "#475569", backgroundColor: "#f1f5f9" },
        },
      },
    },
  },
  ptBR
);
