import { StyleSheet, Text, View } from 'react-native';
import { radii, spacing } from './theme';
import { useTheme } from './theme-context';

interface IErrorBannerProps {
  message?: string;
}

export function ErrorBanner({ message }: IErrorBannerProps) {
  const theme = useTheme();
  if (!message) return null;
  return (
    <View style={[styles.box, { backgroundColor: theme.errorMuted, borderColor: theme.error }]}>
      <Text style={[styles.text, { color: theme.error }]}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    borderWidth: 1,
    borderRadius: radii.md,
    padding: spacing.sm,
  },
  text: {
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 18,
  },
});
