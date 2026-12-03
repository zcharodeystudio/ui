import { Component, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { radii, spacing } from './theme';
import { useTheme } from './theme-context';

interface IErrorBoundaryProps {
  children: ReactNode;
  title?: string;
  retryLabel?: string;
}

interface IErrorBoundaryState {
  hasError: boolean;
}

interface ICrashFallbackProps {
  title: string;
  retryLabel: string;
  onRetry: () => void;
}

function CrashFallback({ title, retryLabel, onRetry }: ICrashFallbackProps) {
  const theme = useTheme();
  return (
    <View style={[styles.wrap, { backgroundColor: theme.background }]}>
      <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
      <Pressable
        onPress={onRetry}
        accessibilityRole="button"
        style={({ pressed }) => [styles.button, { backgroundColor: theme.primary }, pressed && styles.pressed]}
      >
        <Text style={[styles.buttonText, { color: theme.onPrimary }]}>{retryLabel}</Text>
      </Pressable>
    </View>
  );
}

export class ErrorBoundary extends Component<IErrorBoundaryProps, IErrorBoundaryState> {
  state: IErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): IErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <CrashFallback
          title={this.props.title ?? 'Что-то пошло не так'}
          retryLabel={this.props.retryLabel ?? 'Повторить'}
          onRetry={() => this.setState({ hasError: false })}
        />
      );
    }
    return this.props.children;
  }
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
    gap: spacing.md,
  },
  title: {
    fontSize: 16,
    lineHeight: 22,
    textAlign: 'center',
  },
  button: {
    borderRadius: radii.full,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  pressed: {
    opacity: 0.85,
  },
  buttonText: {
    fontWeight: '700',
    fontSize: 15,
  },
});
