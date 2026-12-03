import { useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { EllipsisText } from './ellipsis-text';
import { radii, spacing } from './theme';
import { useTheme } from './theme-context';

interface ICollapsibleSectionCardProps {
  title: string;
  isNotCollapsedCard?: boolean;
  isAddButton?: boolean;
  onAdd?: () => void;
  children?: ReactNode;
  headerRight?: ReactNode;
  borderless?: boolean;
  defaultCollapsed?: boolean;
}

export function CollapsibleSectionCard({
  title,
  children,
  isNotCollapsedCard = false,
  isAddButton = false,
  onAdd,
  headerRight,
  borderless,
  defaultCollapsed,
}: ICollapsibleSectionCardProps) {
  const theme = useTheme();
  const [collapsed, setCollapsed] = useState(defaultCollapsed ?? !isNotCollapsedCard);
  const expanded = isNotCollapsedCard || !collapsed;
  const toggle = () => setCollapsed((value) => !value);
  return (
    <View
      style={[
        styles.card,
        { backgroundColor: theme.white },
        borderless && styles.cardBorderless,
        !borderless && {
          borderLeftColor: expanded ? theme.primary : theme.textSecondary,
          backgroundColor: expanded ? theme.surface : theme.white,
        },
      ]}
    >
      <View style={[styles.header, borderless && styles.headerBorderless]}>
        {isAddButton && !isNotCollapsedCard ? (
          <View style={styles.headerMain}>
            <Pressable style={({ pressed }) => [styles.titlePressable, pressed && styles.headerPressed]} onPress={toggle}>
              <EllipsisText style={[styles.title, { color: expanded ? theme.text : theme.textSecondary }]} lines={1}>
                {title}
              </EllipsisText>
            </Pressable>
            <Pressable
              style={({ pressed }) => [styles.addButton, { backgroundColor: theme.primary }, pressed && styles.headerPressed]}
              onPress={() => onAdd?.()}
            >
              <Text style={[styles.addButtonIcon, { color: theme.onPrimary }]}>+</Text>
            </Pressable>
          </View>
        ) : (
          <Pressable
            disabled={isNotCollapsedCard && !onAdd}
            style={({ pressed }) => [styles.headerMain, pressed && styles.headerPressed]}
            onPress={() => {
              if (isNotCollapsedCard) {
                onAdd?.();
                return;
              }
              toggle();
            }}
          >
            <EllipsisText style={[styles.title, { color: expanded ? theme.text : theme.textSecondary }]} lines={1}>
              {title}
            </EllipsisText>
            {isAddButton ? (
              <View style={[styles.addButton, { backgroundColor: theme.primary }]}>
                <Text style={[styles.addButtonIcon, { color: theme.onPrimary }]}>+</Text>
              </View>
            ) : null}
          </Pressable>
        )}
        {headerRight}
      </View>
      {children && expanded ? (
        <View style={[styles.content, borderless && styles.contentBorderless, !borderless && [styles.contentDivided, { borderTopColor: theme.border }]]}>
          {children}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderLeftWidth: 4,
    borderRadius: radii.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.xs,
  },
  cardBorderless: {
    borderLeftWidth: 0,
    borderRadius: 0,
    backgroundColor: 'transparent',
    paddingVertical: 0,
    paddingHorizontal: 0,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.sm,
  },
  headerBorderless: {
    padding: 0,
    paddingBottom: spacing.sm,
  },
  headerMain: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
    minWidth: 0,
  },
  titlePressable: { flex: 1, minWidth: 0 },
  headerPressed: { opacity: 0.85 },
  title: { flex: 1, fontSize: 16, fontWeight: '700' },
  content: {
    paddingHorizontal: spacing.xs,
    paddingBottom: spacing.xs,
  },
  contentBorderless: {
    paddingHorizontal: 0,
    paddingBottom: 0,
  },
  contentDivided: {
    marginTop: spacing.sm,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
  },
  addButton: {
    borderRadius: radii.full,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  addButtonIcon: {
    fontSize: 16,
    fontWeight: '700',
  },
});
