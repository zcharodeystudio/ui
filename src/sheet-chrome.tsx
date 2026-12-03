import { Pressable, StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Button } from './button';
import { EllipsisText } from './ellipsis-text';
import { useTheme } from './theme-context';

interface ISheetTitleProps {
  children: string;
}

interface ISheetErrorProps {
  message?: string;
}

interface ISheetFooterProps {
  onConfirm: () => void;
  confirmTitle?: string;
  isSaving?: boolean;
  disabled?: boolean;
}

interface ISheetBackButtonProps {
  onPress: () => void;
  label?: string;
}

export function SheetBackButton({ onPress, label = 'Назад' }: ISheetBackButtonProps) {
  const theme = useTheme();
  return (
    <Pressable
      onPress={onPress}
      hitSlop={8}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [styles.back, pressed && styles.pressed]}
    >
      <Ionicons name="chevron-back" size={22} color={theme.primary} />
    </Pressable>
  );
}

export function SheetTitle({ children }: ISheetTitleProps) {
  const theme = useTheme();
  return (
    <EllipsisText style={[styles.title, { color: theme.text }]} lines={2}>
      {children}
    </EllipsisText>
  );
}

export function SheetError({ message }: ISheetErrorProps) {
  const theme = useTheme();
  if (!message) return null;
  return <Text style={[styles.error, { color: theme.error }]}>{message}</Text>;
}

export function SheetFooter({ onConfirm, confirmTitle = 'Сохранить', isSaving, disabled }: ISheetFooterProps) {
  return <Button title={confirmTitle} onPress={onConfirm} loading={isSaving} disabled={disabled} />;
}

const styles = StyleSheet.create({
  title: {
    fontSize: 20,
    fontWeight: '700',
  },
  back: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -6,
  },
  pressed: {
    opacity: 0.6,
  },
  error: {
    fontSize: 14,
  },
});
