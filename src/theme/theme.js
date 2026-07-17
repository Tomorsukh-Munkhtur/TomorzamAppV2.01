// Design system for TomorzamApp — single source of truth for visual language.
// A calm, professional learning palette: indigo primary, warm amber accent.

export const colors = {
  // Brand
  primary: "#4F46E5",
  primaryDark: "#4338CA",
  primarySoft: "#EEF2FF",
  primaryMuted: "#C7D2FE",

  // Accent (streaks, highlights)
  accent: "#F59E0B",
  accentSoft: "#FEF3C7",

  // Semantic
  success: "#10B981",
  successSoft: "#D1FAE5",
  danger: "#EF4444",
  dangerSoft: "#FEE2E2",
  warning: "#F59E0B",

  // Neutrals
  bg: "#F8FAFC",
  surface: "#FFFFFF",
  surfaceAlt: "#F1F5F9",
  border: "#E2E8F0",
  borderStrong: "#CBD5E1",

  // Text
  text: "#0F172A",
  textMuted: "#64748B",
  textFaint: "#94A3B8",
  onPrimary: "#FFFFFF",

  // Misc
  overlay: "rgba(15, 23, 42, 0.45)",
};

// Per-category accent colors used across cards and badges.
export const categoryColors = {
  order: { color: "#4F46E5", soft: "#EEF2FF" },
  rule: { color: "#0EA5E9", soft: "#E0F2FE" },
  procedure: { color: "#10B981", soft: "#D1FAE5" },
  signal: { color: "#DC2626", soft: "#FEE2E2" },
  default: { color: "#64748B", soft: "#F1F5F9" },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
};

export const radii = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 999,
};

export const typography = {
  display: { fontSize: 30, fontWeight: "800", letterSpacing: -0.5 },
  h1: { fontSize: 24, fontWeight: "800", letterSpacing: -0.3 },
  h2: { fontSize: 20, fontWeight: "700", letterSpacing: -0.2 },
  h3: { fontSize: 17, fontWeight: "700" },
  body: { fontSize: 15, fontWeight: "500" },
  bodyLg: { fontSize: 16, fontWeight: "500", lineHeight: 24 },
  label: { fontSize: 13, fontWeight: "600" },
  caption: { fontSize: 12, fontWeight: "600" },
};

export const shadows = {
  sm: {
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
  },
  md: {
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  lg: {
    shadowColor: "#4F46E5",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 20,
    elevation: 8,
  },
};

export const theme = { colors, categoryColors, spacing, radii, typography, shadows };
export default theme;
