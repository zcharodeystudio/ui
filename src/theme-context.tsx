import { createContext, useContext, type ReactNode } from 'react';
import type { ITheme } from './theme';

const ThemeContext = createContext<ITheme | null>(null);

interface IThemeProviderProps {
  theme: ITheme;
  children: ReactNode;
}

export function ThemeProvider({ theme, children }: IThemeProviderProps) {
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const theme = useContext(ThemeContext);
  if (!theme) throw new Error('ThemeProvider is missing');
  return theme;
}
