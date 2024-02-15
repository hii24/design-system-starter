export const colors = {
  light: {
    bg: "#ffffff",
    surface: "#f7f7f7",
    surfaceHover: "#efefef",
    text: "#0a0a0a",
    textMuted: "#525252",
    border: "#e0e0e0",
    primary: "#00f7ff",
    primaryHover: "#00d4dd",
    onPrimary: "#0d1117",
    danger: "#dc2626",
    dangerHover: "#b91c1c",
    focus: "#00f7ff",
  },
  dark: {
    bg: "#0d1117",
    surface: "#161b22",
    surfaceHover: "#1f242d",
    text: "#f5f5f5",
    textMuted: "#a0a0a0",
    border: "#30363d",
    primary: "#00f7ff",
    primaryHover: "#33f9ff",
    onPrimary: "#0d1117",
    danger: "#ef4444",
    dangerHover: "#f87171",
    focus: "#00f7ff",
  },
} as const;

export const spacing = { 0: 0, 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 8: 32, 10: 40, 12: 48 } as const;

export const radii = { sm: 4, md: 8, lg: 12, xl: 16, pill: 9999 } as const;

export const typography = {
  fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  fontFamilyMono: 'ui-monospace, SFMono-Regular, "JetBrains Mono", monospace',
  text: { sm: 14, base: 16, lg: 18, xl: 20, "2xl": 24, "3xl": 32 },
  weight: { regular: 400, medium: 500, semibold: 600, bold: 700 },
} as const;

export type ThemeName = keyof typeof colors;
export type Theme = (typeof colors)[ThemeName];

export const tokens = { colors, spacing, radii, typography };
