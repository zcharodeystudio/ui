import { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import DatePicker from 'react-native-date-picker';
import { Ionicons } from '@expo/vector-icons';
import { radii, spacing } from './theme';
import { useTheme } from './theme-context';

interface IDateFieldProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  error?: string;
  placeholder?: string;
  title?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  maximumDate?: Date;
  locale?: string;
}

function dateFromValue(value: string) {
  if (!value) return new Date();
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? new Date() : parsed;
}

export function DateField({
  value,
  onChange,
  label,
  error,
  placeholder = 'Выберите дату',
  title = 'Дата',
  confirmLabel = 'Готово',
  cancelLabel = 'Отмена',
  maximumDate,
  locale,
}: IDateFieldProps) {
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState(dateFromValue(value));
  const confirm = (selected: Date) => {
    setOpen(false);
    if (maximumDate && selected > maximumDate) return;
    setDate(selected);
    onChange(selected.toISOString().split('T')[0]);
  };
  return (
    <View style={styles.wrap}>
      {label ? <Text style={[styles.label, { color: theme.text }]}>{label}</Text> : null}
      {Platform.OS === 'web' ? (
        <TextInput
          value={value}
          onChangeText={onChange}
          placeholder={placeholder}
          placeholderTextColor={theme.textSecondary}
          autoCapitalize="none"
          style={[styles.field, { borderColor: theme.border, color: theme.text, backgroundColor: theme.white }]}
        />
      ) : (
        <>
          <Pressable
            style={[styles.field, { borderColor: theme.primary, backgroundColor: theme.primaryMuted }]}
            onPress={() => {
              setDate(dateFromValue(value));
              setOpen(true);
            }}
          >
            <Ionicons name="calendar-outline" size={20} color={theme.primary} />
            <Text style={[styles.value, { color: value ? theme.text : theme.primaryPressed }]}>{value || placeholder}</Text>
            <Ionicons name="chevron-down" size={18} color={theme.primary} />
          </Pressable>
          <DatePicker
            modal
            open={open}
            date={date}
            mode="date"
            locale={locale}
            theme="light"
            title={title}
            confirmText={confirmLabel}
            cancelText={cancelLabel}
            maximumDate={maximumDate}
            onConfirm={confirm}
            onCancel={() => setOpen(false)}
          />
        </>
      )}
      {error ? <Text style={[styles.error, { color: theme.error }]}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.xs },
  label: { fontSize: 14, fontWeight: '600' },
  field: {
    minHeight: 48,
    borderWidth: 1,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    fontSize: 16,
  },
  value: { flex: 1, fontSize: 16 },
  error: { fontSize: 13 },
});
