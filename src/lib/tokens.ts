export const PALETTE = {
  // Brand Red (Primary CTA)
  red: "#E54D4B",
  redDark: "#D43D3B",
  redSoft: "#FEF1F1",
  redTint: "#FFF6F5",
  redBorder: "#FBDADA",

  // Brand Blue (Secondary & Hero)
  blue: "#3A6DF0",
  blueDeep: "#1D4ED8",
  blueRoyal: "#2563EB",
  blueSky: "#60A5FA",
  blueSoft: "#EDF2FE",
  blueUltraLight: "#F4F7FE",
  blueBorder: "#D9E4FC",

  // Navy / Slate Text
  navy: "#0F172A",
  navyDeep: "#172554",
  ink: "#1E293B",
  inkSecondary: "#64748B",
  inkMuted: "#94A3B8",

  // Surfaces
  white: "#FFFFFF",
  canvas: "#F6F7FA",
  border: "#E5E9F0",
} as const;

export const GRADIENTS = {
  hero: "linear-gradient(180deg, #172554 0%, #1D4ED8 38%, #3A6DF0 72%, #60A5FA 100%)",
  proBanner: "linear-gradient(135deg, #172554 0%, #1D4ED8 55%, #3A6DF0 100%)",
  redCta: "linear-gradient(135deg, #E54D4B 0%, #D43D3B 100%)",
} as const;

export const RADII = {
  pill: "9999px",
  sheet: "40px",
  cardLg: "24px",
  cardMd: "20px",
  button: "14px",
} as const;

export const MOTION = {
  fast: "150ms",
  base: "220ms",
  slow: "360ms",
  easing: "cubic-bezier(0.22, 1, 0.36, 1)",
} as const;
