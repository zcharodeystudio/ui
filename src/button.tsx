import { ActivityIndicator, Pressable, StyleSheet, Text, type PressableProps, type ViewStyle } from 'react-native';
import { radii, spacing } from './theme';
import { useTheme } from './theme-context';

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';

interface IButtonProps extends PressableProps {
  title: string;
  variant?: ButtonVariant;
  loading?: boolean;
}

export function Button({ title, variant = 'primary', loading = false, disabled, style, ...props }: IButtonProps) {
  const theme = useTheme();
  const blocked = disabled || loading;
  return (
    <Pressable
      accessibilityRole="button"
      disabled={blocked}
      style={({ pressed }) => [
        styles.base,
        variant === 'primary' && { backgroundColor: theme.primary },
        variant === 'secondary' && { backgroundColor: theme.surface, borderWidth: 1, borderColor: theme.border },
        variant === 'danger' && { backgroundColor: theme.errorMuted },
        variant === 'ghost' && styles.ghost,
        pressed && !blocked && styles.pressed,
        blocked && styles.disabled,
        style as ViewStyle | undefined,
      ]}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'primary' ? theme.onPrimary : theme.primary} />
      ) : (
        <Text
          style={[
            styles.label,
            variant === 'primary' && { color: theme.onPrimary },
            variant === 'secondary' && { color: theme.text },
            variant === 'danger' && { color: theme.error },
            variant === 'ghost' && { color: theme.text },
          ]}
        >
          {title}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 48,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
  ghost: {
    backgroundColor: 'transparent',
  },
  pressed: {
    opacity: 0.9,
  },
  disabled: {
    opacity: 0.55,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
  },
});
