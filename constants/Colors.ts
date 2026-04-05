export const Colors = {
  // Primary Brand
  primary: "#6D28D9", // CTA start (gradient)
  primaryDark: "#5B21B6", // CTA end (gradient)
  primaryLight: "#7C3AED", // Accent purple used across UI

  // Accent shades
  accent: "#A78BFA", // Links, highlights
  accentSoft: "#C4B5FD", // Chips text, subtle accents

  // Backgrounds
  appBackgroundGradient: ["#191C26", "#35205F", "#6D3FCB"] as const,

  // Solid background (for the Views)
  appBackground: "#5B21B6", // eller "rgba(91, 33, 182, 0.5)"

  // Surfaces / Cards
  cardBackground: "rgba(28, 20, 51, 0.95)", // #1C1433 with 95% opacity Card base
  cardBackgroundLight: "rgba(34, 26, 61, 0.55)", // #221A3D with 55% opacity
  surface: "rgba(124, 58, 237, 0.15)", // Surface fill (15% look in design)

  // Text
  textPrimary: "#F5F3FF", // Titles
  textSecondary: "#E9D5FF", // Body text
  textTertiary: "#C4B5FD", // Secondary UI text
  textMuted: "#A78BFA", // Links (Read more etc)
  textDisabled: "#7C3AED",

  // Borders & Dividers
  border: "rgba(124, 58, 237, 0.25)", // #7C3AED @ 25%
  borderLight: "rgba(167, 139, 250, 0.20)", // #A78BFA @ 20%
  divider: "rgba(167, 139, 250, 0.20)",

  // Chips
  chipBackground: "rgba(34, 26, 61, 0.20)", // #221A3D @ 20%
  chipBorder: "rgba(124, 58, 237, 0.25)", // 7C3AED @ 25%
  chipText: "#C4B5FD",

  // Buttons
  buttonPrimaryStart: "#6D28D9",
  buttonPrimaryEnd: "#5B21B6",
  buttonText: "#F5F3FF",
  buttonGradient: ["rgba(109,40,217,0)", "#5B21B6"] as const,
  buttonDeny: "#221A3D",
  buttonBorderDeny: "rgba(124, 58, 237, 0.7)",

  // Inputs
  inputBackground: "transparent",
  inputBorder: "#E9D5FF",
  inputText: "#F5F3FF",
  inputPlaceholder: "#A78BFA",

  // Icons
  iconPrimary: "#F5F3FF",
  iconSecondary: "#C4B5FD",
  iconAccent: "#A78BFA",

  // Preferences
  filterBackground: "rgba(42, 31, 77, 0.95)", // #2A1F4D @ 95%
  filterIcon: "rgba(196, 181, 253, 0.7)", // #C4B5FD @ 70%

  // Status
  success: "#22C55E",
  error: "#EF4444",
  warning: "#F59E0B",
  info: "#3B82F6",

  // Overlays
  overlay: "rgba(0,0,0,0.5)",
  overlayLight: "rgba(0,0,0,0.3)",

  // Shadows
  shadow: "rgba(0,0,0,0.4)",
  shadowSoft: "rgba(0,0,0,0.25)",
};
