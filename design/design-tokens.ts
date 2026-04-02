export const designTokens = {
  colors: {
    ink: "#12324B",
    inkSoft: "#54738B",
    sea: "#0F6E8C",
    seaDeep: "#0B4A68",
    aqua: "#6ED3E8",
    mist: "#EAF6FB",
    shell: "#FFFDF8",
    sand: "#F4E7CF",
    coral: "#FF8F70",
    success: "#27A376",
    border: "rgba(18, 50, 75, 0.12)",
    glass: "rgba(255, 255, 255, 0.76)",
    overlay: "rgba(7, 27, 41, 0.48)",
  },
  gradients: {
    page: "linear-gradient(180deg, #F6FBFF 0%, #FFFDF8 52%, #F5FBFF 100%)",
    heroGlow:
      "radial-gradient(circle at top left, rgba(110, 211, 232, 0.38), transparent 40%), radial-gradient(circle at bottom right, rgba(244, 231, 207, 0.8), transparent 35%)",
    button: "linear-gradient(135deg, #0F6E8C 0%, #0B4A68 100%)",
    accent: "linear-gradient(135deg, #FF8F70 0%, #F4B860 100%)",
  },
  typography: {
    fontFamily: {
      base: '"Avenir Next", "Segoe UI", sans-serif',
      accent: '"Trebuchet MS", "Avenir Next", sans-serif',
    },
    fontSize: {
      hero: "clamp(2.75rem, 6vw, 5.5rem)",
      h2: "clamp(2rem, 4vw, 3.25rem)",
      body: "1rem",
      bodyLarge: "1.125rem",
      label: "0.8125rem",
    },
    lineHeight: {
      tight: 1,
      title: 1.02,
      body: 1.6,
    },
    letterSpacing: {
      tight: "-0.04em",
      normal: "-0.02em",
      wide: "0.08em",
    },
  },
  spacing: {
    xs: "0.5rem",
    sm: "0.75rem",
    md: "1rem",
    lg: "1.5rem",
    xl: "2rem",
    "2xl": "3rem",
    "3xl": "4.5rem",
    "4xl": "6rem",
  },
  radii: {
    sm: "1rem",
    md: "1.5rem",
    lg: "2rem",
    pill: "999px",
  },
  shadows: {
    soft: "0 20px 60px rgba(15, 74, 104, 0.12)",
    hover: "0 24px 80px rgba(11, 74, 104, 0.18)",
    glow: "0 0 0 1px rgba(255, 255, 255, 0.32), 0 24px 80px rgba(110, 211, 232, 0.22)",
  },
  layout: {
    container: "min(1200px, calc(100% - 32px))",
    sectionGap: "clamp(4rem, 8vw, 7rem)",
    headerHeight: "5.5rem",
  },
  motion: {
    fast: "180ms",
    base: "280ms",
    slow: "500ms",
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
  },
} as const;

export type DesignTokens = typeof designTokens;
