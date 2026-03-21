"use client";

import { createTheme } from "@mui/material/styles";
import { alpha } from "@mui/material/styles";

export function getTheme(mode: "light" | "dark") {
  const isDark = mode === "dark";

  // --- Dark Design System Tokens ---
  const dark = {
    page: "#0B1220",
    section: "#0F1A2E",
    surface: "#111F36",
    card: "#152846",
    elevated: "#193154",
    modal: "#0E1A30",
    divider: "rgba(255,255,255,0.08)",
    border: "rgba(255,255,255,0.10)",
    textPrimary: "#EAF2FF",
    textSecondary: "rgba(234,242,255,0.72)",
    primary: "#60A5FA",
    secondary: "#22D3EE",
  };

  // --- Light Design System Tokens ---
  const light = {
    page: "#EEF2FF", // soft indigo background
    section: "#F8FAFF", // alternating section bg
    surface: "#FFFFFF", // cards and paper
    elevated: "#F1F5FF", // hover state
    divider: "rgba(37,99,235,0.08)",
    border: "rgba(37,99,235,0.12)",
    textPrimary: "#0F172A",
    textSecondary: "rgba(15,23,42,0.65)",
    primary: "#2563EB",
    secondary: "#0EA5E9",
  };

  return createTheme({
    palette: {
      mode,
      ...(isDark
        ? {
            background: {
              default: dark.page,
              paper: dark.surface,
            },
            primary: { main: dark.primary },
            secondary: { main: dark.secondary },
            text: {
              primary: dark.textPrimary,
              secondary: dark.textSecondary,
            },
            divider: dark.divider,
            success: { main: "#22C55E" },
            warning: { main: "#F59E0B" },
            error: { main: "#EF4444" },
            info: { main: "#38BDF8" },
          }
        : {
            background: {
              default: light.page, // 👈 soft indigo tint
              paper: light.surface,
            },
            primary: { main: light.primary },
            secondary: { main: light.secondary },
            text: {
              primary: light.textPrimary,
              secondary: light.textSecondary,
            },
            divider: light.divider, // 👈 blue-tinted divider
            success: { main: "#16A34A" },
            warning: { main: "#D97706" },
            error: { main: "#DC2626" },
            info: { main: "#0284C7" },
          }),
    },

    shape: { borderRadius: 16 },

    typography: {
      fontFamily:
        "Roboto, system-ui, -apple-system, Segoe UI, Arial, sans-serif",
    },

    components: {
      MuiCard: {
        styleOverrides: {
          root: ({ theme }) => ({
            borderRadius: theme.shape.borderRadius,
            border: isDark
              ? `1px solid ${alpha(theme.palette.common.white, 0.08)}`
              : `1px solid ${light.border}`, // 👈 blue-tinted border
            backgroundColor: isDark ? dark.card : light.surface,
            boxShadow: isDark
              ? "0 12px 40px rgba(0,0,0,0.35)"
              : "0 4px 24px rgba(37,99,235,0.08)", // 👈 blue-tinted shadow
          }),
        },
      },

      MuiPaper: {
        styleOverrides: {
          root: () => ({
            backgroundImage: "none",
          }),
          // Add subtle blue shadow to paper elements in light mode
          elevation1: {
            boxShadow: isDark
              ? "0 4px 12px rgba(0,0,0,0.3)"
              : "0 2px 12px rgba(37,99,235,0.06)",
          },
        },
      },

      MuiChip: {
        styleOverrides: {
          colorDefault: {
            // Default chip — ensure contrast in both modes
            backgroundColor: isDark ? "#1E3A5F" : "#DBEAFE",
            color: isDark ? "#EAF2FF" : "#1E40AF",
            "& .MuiChip-label": {
              color: isDark ? "#EAF2FF" : "#1E40AF",
            },
          },
        },
      },

      MuiButton: {
        styleOverrides: {
          root: {
            // Ensure focus is visible on all buttons
            "&:focus-visible": {
              outline: `3px solid ${isDark ? dark.primary : light.primary}`,
              outlineOffset: "3px",
            },
          },
          containedPrimary: {
            // Ensure text contrast on contained buttons
            color: isDark ? "#0B1220" : "#FFFFFF",
            fontWeight: 700,
            boxShadow: isDark
              ? "0 4px 14px rgba(96,165,250,0.3)"
              : "0 4px 14px rgba(37,99,235,0.25)",
            "&:hover": {
              boxShadow: isDark
                ? "0 6px 20px rgba(96,165,250,0.4)"
                : "0 6px 20px rgba(37,99,235,0.35)",
            },
          },
          outlinedPrimary: {
            borderColor: isDark ? dark.primary : light.primary,
            "&:hover": {
              backgroundColor: isDark
                ? alpha("#60A5FA", 0.08)
                : alpha("#2563EB", 0.06),
            },
          },
        },
      },

      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundImage: "none",
            backgroundColor: isDark
              ? alpha(dark.surface, 0.72)
              : alpha(light.surface, 0.82),
          },
        },
      },

      MuiDivider: {
        styleOverrides: {
          root: {
            borderColor: isDark ? dark.divider : light.divider,
          },
        },
      },

      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            // Blue-tinted input borders in light mode
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: isDark ? dark.border : light.border,
            },
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: isDark ? dark.primary : light.primary,
            },
          },
        },
      },

      MuiToggleButton: {
        styleOverrides: {
          root: {
            "&.Mui-selected": {
              backgroundColor: isDark ? dark.primary : light.primary,
              color: isDark ? "#0B1220" : "#FFFFFF",
              "&:hover": {
                backgroundColor: isDark
                  ? alpha(dark.primary, 0.85)
                  : alpha(light.primary, 0.85),
              },
            },
          },
        },
      },
      MuiButtonBase: {
        styleOverrides: {
          root: {
            // Visible focus ring for keyboard navigation on all clickable elements
            "&:focus-visible": {
              outline: `3px solid ${isDark ? dark.primary : light.primary}`,
              outlineOffset: "3px",
              borderRadius: "4px",
            },
          },
        },
      },
    },
  });
}
