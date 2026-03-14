import { createTheme } from "@mui/material/styles";
import { alpha } from "@mui/material/styles";

export function getTheme(mode: "light" | "dark") {
  const isDark = mode === "dark";

  // --- Dark Design System Tokens ---
  const dark = {
    // Base
    page: "#0B1220", // deepest (background)
    section: "#0F1A2E", // section panels (alt bg)
    surface: "#111F36", // "paper" surface
    card: "#152846", // cards (more contrast)
    elevated: "#193154", // hover/elevated cards
    modal: "#0E1A30", // dialogs

    // Lines
    divider: "rgba(255,255,255,0.08)",
    border: "rgba(255,255,255,0.10)",

    // Text
    textPrimary: "#EAF2FF",
    textSecondary: "rgba(234,242,255,0.72)",

    // Brand
    primary: "#3B82F6", // slightly brighter than 2563EB in dark mode
    secondary: "#22D3EE", // cyan accent
  };

  return createTheme({
    palette: {
      mode,
      ...(isDark
        ? {
            background: {
              default: dark.page, // ✅ page background
              paper: dark.surface, // ✅ base surface (paper)
            },

            primary: { main: dark.primary },
            secondary: { main: dark.secondary },

            text: {
              primary: dark.textPrimary,
              secondary: dark.textSecondary,
            },

            divider: dark.divider,

            // Optional semantic colors (good for chips/badges)
            success: { main: "#22C55E" },
            warning: { main: "#F59E0B" },
            error: { main: "#EF4444" },
            info: { main: "#38BDF8" },
          }
        : {
            // keep your light palette as-is for now
            background: { default: "#F8FAFC", paper: "#FFFFFF" },
            primary: { main: "#2563EB" },
            secondary: { main: "#0EA5E9" },
            text: { primary: "#0F172A", secondary: "rgba(15,23,42,0.70)" },
            divider: "rgba(15,23,42,0.08)",
          }),
    },

    shape: { borderRadius: 16 },

    typography: {
      fontFamily:
        "Roboto, system-ui, -apple-system, Segoe UI, Arial, sans-serif",
    },

    components: {
      // ✅ Make cards feel consistent everywhere
      MuiCard: {
        styleOverrides: {
          root: ({ theme }) => ({
            borderRadius: theme.shape.borderRadius,
            border: `1px solid ${alpha(theme.palette.common.white, 0.08)}`,
            backgroundColor: isDark
              ? dark.card
              : theme.palette.background.paper,
            boxShadow: isDark
              ? "0 12px 40px rgba(0,0,0,0.35)"
              : "0 10px 30px rgba(0,0,0,0.08)",
          }),
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: ({}) => ({
            backgroundImage: "none",
          }),
        },
      },
    },
  });
}
