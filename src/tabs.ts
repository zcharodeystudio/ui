import type { ITheme } from './theme';

interface ITabScreenOptions {
  headerShown: boolean;
  tabBarActiveTintColor: string;
  tabBarInactiveTintColor: string;
  tabBarShowLabel: boolean;
  tabBarLabelStyle: { fontSize: number; fontWeight: '700' };
  tabBarStyle: {
    backgroundColor: string;
    borderTopColor: string;
    height: number;
    paddingBottom: number;
    paddingTop: number;
  };
}

export function tabScreenOptions(theme: ITheme, bottomInset: number, showLabel = true): ITabScreenOptions {
  return {
    headerShown: false,
    tabBarActiveTintColor: theme.primary,
    tabBarInactiveTintColor: theme.textSecondary,
    tabBarShowLabel: showLabel,
    tabBarLabelStyle: { fontSize: 12, fontWeight: '700' },
    tabBarStyle: {
      backgroundColor: theme.surface,
      borderTopColor: theme.border,
      height: 58 + bottomInset,
      paddingBottom: bottomInset,
      paddingTop: 6,
    },
  };
}
