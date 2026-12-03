export interface ITheme {
  background: string;
  surface: string;
  border: string;
  text: string;
  textSecondary: string;
  primary: string;
  primaryPressed: string;
  primaryMuted: string;
  error: string;
  errorMuted: string;
  white: string;
  onPrimary: string;
}

export const radii = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 999,
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const contentMaxWidth = 430;
