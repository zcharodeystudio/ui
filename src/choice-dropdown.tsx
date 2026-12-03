import { useRef, useState } from 'react';
import { Dimensions, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { radii, spacing } from './theme';
import { useTheme } from './theme-context';

export interface IChoiceOption {
  value: string;
  label: string;
}

interface IChoiceDropdownProps {
  label?: string;
  value: string;
  options: IChoiceOption[];
  onChange: (value: string) => void;
  placeholder?: string;
}

interface IMenuAnchor {
  x: number;
  y: number;
  width: number;
  height: number;
  openUp: boolean;
}

const OPTION_HEIGHT = 44;
const MENU_MAX_HEIGHT = 280;
const MENU_GAP = 4;

export function ChoiceDropdown({ label, value, options, onChange, placeholder = 'Выбрать' }: IChoiceDropdownProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const anchorRef = useRef<View>(null);
  const [anchor, setAnchor] = useState<IMenuAnchor | null>(null);
  const selected = options.find((option) => option.value === value);
  const menuHeight = Math.min(MENU_MAX_HEIGHT, Math.max(options.length, 1) * OPTION_HEIGHT + spacing.sm);
  function close() {
    setAnchor(null);
  }
  function select(next: string) {
    onChange(next);
    setAnchor(null);
  }
  function placeMenu(x: number, y: number, width: number, height: number) {
    const window = Dimensions.get('window');
    const belowTop = y + height + MENU_GAP;
    const spaceBelow = window.height - belowTop - insets.bottom;
    const spaceAbove = y - insets.top;
    const openUp = spaceBelow < menuHeight && spaceAbove > spaceBelow;
    const available = openUp ? spaceAbove - MENU_GAP : spaceBelow;
    const heightLimit = Math.max(OPTION_HEIGHT, Math.min(menuHeight, available));
    const top = openUp ? Math.max(insets.top, y - MENU_GAP - heightLimit) : belowTop;
    const left = Math.max(8, Math.min(x, window.width - width - 8));
    setAnchor({ x: left, y: top, width, height: heightLimit, openUp });
  }
  function open() {
    anchorRef.current?.measureInWindow((x, y, width, height) => {
      placeMenu(x, y, width, height);
    });
  }
  return (
    <View style={styles.wrap}>
      {label ? <Text style={[styles.label, { color: theme.text }]}>{label}</Text> : null}
      <View ref={anchorRef} collapsable={false}>
        <Pressable
          accessibilityRole="button"
          onPress={open}
          style={({ pressed }) => [
            styles.field,
            { borderColor: theme.border, backgroundColor: theme.white },
            pressed && styles.pressed,
          ]}
        >
          <Text style={[styles.value, { color: selected ? theme.text : theme.textSecondary }]} numberOfLines={1}>
            {selected?.label ?? placeholder}
          </Text>
          <Ionicons name={anchor?.openUp ? 'chevron-up' : 'chevron-down'} size={18} color={theme.textSecondary} />
        </Pressable>
      </View>
      <Modal visible={Boolean(anchor)} transparent animationType="fade" onRequestClose={close} statusBarTranslucent>
        <View style={styles.overlay}>
          <Pressable style={StyleSheet.absoluteFill} onPress={close} />
          {anchor && (
            <View
              style={[
                styles.menu,
                {
                  top: anchor.y,
                  left: anchor.x,
                  width: anchor.width,
                  height: anchor.height,
                  borderColor: theme.border,
                  backgroundColor: theme.white,
                },
              ]}
            >
              <ScrollView keyboardShouldPersistTaps="handled" bounces={false}>
                {options.map((option) => {
                  const active = option.value === value;
                  return (
                    <Pressable
                      key={option.value}
                      accessibilityRole="button"
                      accessibilityState={{ selected: active }}
                      onPress={() => select(option.value)}
                      style={[styles.option, active && { backgroundColor: theme.primaryMuted }]}
                    >
                      <Text style={[styles.optionText, { color: active ? theme.primaryPressed : theme.text }, active && styles.optionTextOn]}>
                        {option.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </ScrollView>
            </View>
          )}
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.xs },
  label: { fontSize: 14, fontWeight: '600' },
  field: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radii.md,
    borderWidth: 1,
  },
  pressed: { opacity: 0.85 },
  value: { flex: 1, fontSize: 16 },
  overlay: { flex: 1 },
  menu: {
    position: 'absolute',
    borderRadius: radii.md,
    borderWidth: 1,
    overflow: 'hidden',
  },
  option: {
    minHeight: OPTION_HEIGHT,
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
  },
  optionText: { fontSize: 16 },
  optionTextOn: { fontWeight: '700' },
});
