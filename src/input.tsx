import { forwardRef, useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { radii, spacing } from './theme';
import { useTheme } from './theme-context';

interface IInputProps extends TextInputProps {
  label?: string;
  error?: string;
  onEnter?: () => void;
  accessory?: ReactNode;
}

export const Input = forwardRef<TextInput, IInputProps>(function Input(
  { label, error, onEnter, accessory, style, editable = true, onSubmitEditing, ...props },
  ref,
) {
  const theme = useTheme();
  return (
    <View style={styles.wrap}>
      {label && <Text style={[styles.label, { color: theme.text }]}>{label}</Text>}
      <View
        style={[
          styles.box,
          { borderColor: error ? theme.error : theme.border, backgroundColor: theme.surface },
        ]}
      >
        <TextInput
          ref={ref}
          editable={editable}
          placeholderTextColor={theme.textSecondary}
          style={[styles.input, { color: theme.text }, style]}
          onSubmitEditing={(event) => {
            onEnter?.();
            onSubmitEditing?.(event);
          }}
          {...props}
        />
        {accessory}
      </View>
      {error && <Text style={[styles.error, { color: theme.error }]}>{error}</Text>}
    </View>
  );
});

export const PasswordInput = forwardRef<TextInput, IInputProps>(function PasswordInput(props, ref) {
  const theme = useTheme();
  const [visible, setVisible] = useState(false);
  return (
    <Input
      ref={ref}
      {...props}
      secureTextEntry={!visible}
      style={[styles.password, props.style]}
      accessory={
        <Pressable onPress={() => setVisible((value) => !value)} hitSlop={8} style={styles.eye}>
          <Ionicons name={visible ? 'eye-off-outline' : 'eye-outline'} size={22} color={theme.textSecondary} />
        </Pressable>
      }
    />
  );
});

const styles = StyleSheet.create({
  wrap: {
    gap: spacing.xs,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
  },
  box: {
    minHeight: 48,
    borderWidth: 1,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    paddingVertical: spacing.sm,
    fontSize: 16,
  },
  password: {
    paddingRight: 36,
  },
  error: {
    fontSize: 13,
  },
  eye: {
    position: 'absolute',
    right: 14,
    top: 13,
  },
});
