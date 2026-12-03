import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInUp, FadeOutUp } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { radii, spacing } from './theme';
import { useTheme } from './theme-context';

export type ToastKind = 'success' | 'error' | 'info';

interface IToastItem {
  message: string;
  kind: ToastKind;
}

type Listener = (item: IToastItem) => void;

let listener: Listener | null = null;

export function showToast(message: string, kind: ToastKind = 'info') {
  listener?.({ message, kind });
}

export function ToastHost() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [item, setItem] = useState<IToastItem | null>(null);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    listener = (next) => {
      setItem(next);
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => setItem(null), 3200);
    };
    return () => {
      if (listener) listener = null;
      if (timer) clearTimeout(timer);
    };
  }, []);
  if (!item) return null;
  const accent = item.kind === 'error' ? theme.error : item.kind === 'success' ? theme.primary : theme.textSecondary;
  const muted = item.kind === 'error' ? theme.errorMuted : item.kind === 'success' ? theme.primaryMuted : theme.surface;
  return (
    <Animated.View entering={FadeInUp.duration(220)} exiting={FadeOutUp.duration(180)} style={[styles.wrap, { top: insets.top + 8 }]}>
      <View style={[styles.card, { borderColor: accent, backgroundColor: muted }]}>
        <View style={[styles.accent, { backgroundColor: accent }]} />
        <Text style={[styles.text, { color: theme.text }]}>{item.message}</Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    left: spacing.lg,
    right: spacing.lg,
    maxWidth: 430,
    alignSelf: 'center',
  },
  card: {
    flexDirection: 'row',
    borderRadius: radii.lg,
    borderWidth: 1,
    overflow: 'hidden',
  },
  accent: { width: 4 },
  text: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
  },
});
