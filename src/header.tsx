import { type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { EllipsisText } from './ellipsis-text';
import { radii, spacing } from './theme';
import { useTheme } from './theme-context';

interface IBackButtonProps {
  onPress: () => void;
  label?: string;
}

export function BackButton({ onPress, label = 'Назад' }: IBackButtonProps) {
  const theme = useTheme();
  return (
    <Pressable onPress={onPress} hitSlop={8} accessibilityRole="button" accessibilityLabel={label} style={styles.backButton}>
      <Ionicons name="chevron-back" size={22} color={theme.primary} />
      <Text style={[styles.backText, { color: theme.primary }]}>{label}</Text>
    </Pressable>
  );
}

interface IHeaderSaveButtonProps {
  onPress: () => void;
  label?: string;
}

export function HeaderSaveButton({ onPress, label = 'Сохранить' }: IHeaderSaveButtonProps) {
  const theme = useTheme();
  const scale = useSharedValue(1);
  const animStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  return (
    <Animated.View style={animStyle}>
      <Pressable
        onPressIn={() => {
          scale.value = withTiming(0.84, { duration: 70 });
        }}
        onPressOut={() => {
          scale.value = withSpring(1, { damping: 14, stiffness: 280 });
        }}
        onPress={onPress}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel={label}
        style={({ pressed }) => [styles.saveButton, { backgroundColor: theme.primary }, pressed && styles.savePressed]}
      >
        <Ionicons name="checkmark" size={22} color={theme.onPrimary} />
      </Pressable>
    </Animated.View>
  );
}

interface IHeaderProps {
  title: string;
  onBack?: () => void;
  backLabel?: string;
  right?: ReactNode;
  backRight?: ReactNode;
  below?: ReactNode;
  titleWrap?: boolean;
}

export function Header({ title, onBack, backLabel, right, backRight, below, titleWrap }: IHeaderProps) {
  const theme = useTheme();
  return (
    <View style={[styles.container, below ? styles.containerTight : undefined]}>
      {(onBack || backRight) && (
        <View style={styles.backRow}>
          {onBack ? <BackButton onPress={onBack} label={backLabel} /> : <View />}
          {backRight ? <View style={styles.right}>{backRight}</View> : null}
        </View>
      )}
      <View style={styles.titleRow}>
        {titleWrap ? (
          <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
        ) : (
          <EllipsisText style={[styles.title, { color: theme.text }]} lines={2}>
            {title}
          </EllipsisText>
        )}
        {right && <View style={styles.right}>{right}</View>}
      </View>
      {below}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  containerTight: {
    gap: 4,
  },
  backRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 2,
  },
  backText: {
    fontSize: 15,
    fontWeight: '600',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  title: {
    flex: 1,
    fontSize: 24,
    fontWeight: '700',
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    flexShrink: 0,
  },
  saveButton: {
    width: 32,
    height: 32,
    borderRadius: radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  savePressed: {
    opacity: 0.85,
  },
});
