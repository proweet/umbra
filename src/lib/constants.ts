// UMBRA — Premium Acetate Frames
export const palette = {
  tortoiseshell: "#3B2314",
  amber: "#C67B2A",
  oxidizedBlack: "#1A1A1A",
  copperGreen: "#2D5E4A",
  glareWhite: "#F5F2E8",
  shadow: "#0D0B09",
  warmBlack: "#1A1512",
  opticianWhite: "#F5F0E8",
  lensDark: "#0A0806",
  stoneLight: "#F0EBE1",
  stoneDark: "#D8CFC0",
  textOnDark: "#F5F2E8",
  textOnLight: "#1A1A1A",
  textMuted: "#8A827A",
} as const;

export const typography = {
  mono: "'JetBrains Mono', 'Fira Code', 'Courier New', monospace",
  serif: "'Cormorant Garamond', Georgia, serif",
} as const;

export const animation = {
  easeOutQuiet: [0.25, 0.1, 0.25, 1.0] as const,
  easeInWeight: [0.42, 0.0, 1.0, 1.0] as const,
  easeOutLong: [0.19, 0.5, 0.22, 1.0] as const,
  duration: { fast: 0.06, step: 0.06, normal: 0.8, slow: 0.9, reveal: 1.2 },
  buttonHover: 1.03,
  buttonPress: 0.97,
} as const;

export const sectionTones = {
  hero: "dark",
  block: "dark",
  steps: "light",
  lens: "dark",
  hardware: "light",
  sizes: "dark",
  atelier: "image",
  spec: "light",
} as const;
