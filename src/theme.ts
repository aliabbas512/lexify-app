import { createTheme } from "@mui/material/styles";

/**
 * Lexify design system:
 * Primary (Navy): #0F172A
 * Accent (Teal): #14B8A6
 * Background: #F8FAFC
 * Font: Inter, Roboto
 */
export const lexifyTheme = createTheme({
  palette: {
    primary: {
      main: "#0F172A", // Deep Navy – headings, logo
    },
    secondary: {
      main: "#14B8A6", // Teal – buttons, links, accents
      dark: "#0D9488",
    },
    background: {
      default: "#F8FAFC",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#0F172A",
      secondary: "#64748B",
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica Neue", Arial, sans-serif',
    h1: { fontWeight: 700, color: "#0F172A" },
    h2: { fontWeight: 700, color: "#0F172A" },
    h3: { fontWeight: 700, color: "#0F172A" },
    h4: { fontWeight: 700, color: "#0F172A" },
    h5: { fontWeight: 700, color: "#0F172A" },
    h6: { fontWeight: 600, color: "#0F172A" },
    body1: { color: "#64748B" },
    body2: { color: "#64748B" },
  },
  shape: {
    borderRadius: 10,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 600,
          borderRadius: 10,
        },
      },
    },
    MuiTypography: {
      styleOverrides: {
        root: {
          fontFamily: '"Inter", "Roboto", "Helvetica Neue", Arial, sans-serif',
        },
      },
    },
  },
});

// Re-export tokens for use in sx when theme callback is needed
export const tokens = {
  primary: "#0F172A",
  accent: "#14B8A6",
  accentHover: "#0D9488",
  background: "#F8FAFC",
  paper: "#FFFFFF",
  textSecondary: "#64748B",
  textMuted: "#334155",
  border: "#E2E8F0",
  borderLight: "#CBD5E1",
  gradient: "linear-gradient(135deg, #0F172A 0%, #1E293B 100%)",
  shadowCard: "0 20px 60px rgba(0,0,0,0.25)",
  shadowButton: "0 6px 16px rgba(20,184,166,0.35)",
} as const;
