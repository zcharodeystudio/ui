import { useEffect, useState, type ReactNode } from 'react';
import { Dimensions, Keyboard, Modal, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated, { runOnJS, useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { SafeAreaProvider, initialWindowMetrics, useSafeAreaInsets } from 'react-native-safe-area-context';
import { radii, spacing } from './theme';
import { useTheme } from './theme-context';

interface IKeyboardAwareSheetProps {
  visible: boolean;
  onClose: () => void;
  children: ReactNode;
  fixedHeight?: number;
  footer?: ReactNode;
}

export function KeyboardAwareSheet({ visible, onClose, children, fixedHeight, footer }: IKeyboardAwareSheetProps) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose} statusBarTranslucent>
      <GestureHandlerRootView style={styles.gestureRoot}>
        <SafeAreaProvider initialMetrics={initialWindowMetrics}>
          <KeyboardAwareSheetBody visible={visible} fixedHeight={fixedHeight} footer={footer} onClose={onClose}>
            {children}
          </KeyboardAwareSheetBody>
        </SafeAreaProvider>
      </GestureHandlerRootView>
    </Modal>
  );
}

function KeyboardAwareSheetBody({
  visible,
  onClose,
  children,
  fixedHeight,
  footer,
}: IKeyboardAwareSheetProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const [windowHeight, setWindowHeight] = useState(() => Dimensions.get('window').height);
  const screenHeight = Dimensions.get('screen').height;
  const resizedByKeyboard = keyboardHeight > 0 && screenHeight - windowHeight >= keyboardHeight * 0.4;
  const lift = resizedByKeyboard ? 0 : keyboardHeight;
  const bottomInset = Math.max(insets.bottom, 20);
  const maxHeight = Math.max(180, windowHeight - lift - insets.top - bottomInset - 8);
  const sheetHeight = fixedHeight ? Math.min(fixedHeight, maxHeight) : undefined;
  const dismissDistance = sheetHeight ?? 480;
  const sheetTranslateY = useSharedValue(0);
  useEffect(() => {
    if (visible) sheetTranslateY.value = 0;
  }, [visible, sheetTranslateY]);
  const dismissPan = Gesture.Pan()
    .activeOffsetY(8)
    .onUpdate((event) => {
      if (event.translationY > 0) sheetTranslateY.value = event.translationY;
    })
    .onEnd((event) => {
      if (event.translationY > 80 || event.velocityY > 800) {
        sheetTranslateY.value = withTiming(dismissDistance, { duration: 180 }, () => runOnJS(onClose)());
        return;
      }
      sheetTranslateY.value = withSpring(0);
    });
  const sheetAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: sheetTranslateY.value }],
  }));
  useEffect(() => {
    const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';
    const show = Keyboard.addListener(showEvent, (event) => {
      setKeyboardHeight(event.endCoordinates.height);
    });
    const hide = Keyboard.addListener(hideEvent, () => setKeyboardHeight(0));
    const dimension = Dimensions.addEventListener('change', ({ window }) => {
      setWindowHeight(window.height);
    });
    return () => {
      show.remove();
      hide.remove();
      dimension.remove();
    };
  }, []);
  return (
    <View style={styles.overlay}>
      <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
      <Animated.View
        style={[
          styles.sheet,
          sheetAnimatedStyle,
          {
            backgroundColor: theme.white,
            maxHeight: sheetHeight ?? maxHeight,
            height: sheetHeight,
            marginBottom: lift + bottomInset,
          },
        ]}
      >
        <GestureDetector gesture={dismissPan}>
          <View style={styles.chrome}>
            <View style={[styles.handle, { backgroundColor: theme.border }]} />
          </View>
        </GestureDetector>
        {sheetHeight ? (
          <>
            <View style={styles.fixedBody}>{children}</View>
            {footer ? <View style={styles.fixedFooter}>{footer}</View> : null}
          </>
        ) : (
          <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
            {children}
            {footer}
          </ScrollView>
        )}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  gestureRoot: { flex: 1 },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopLeftRadius: radii.xl,
    borderTopRightRadius: radii.xl,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
    flexDirection: 'column',
  },
  chrome: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 36,
    paddingTop: spacing.sm,
    paddingBottom: spacing.sm,
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: radii.full,
  },
  content: {
    gap: spacing.md,
    paddingBottom: spacing.sm,
  },
  fixedBody: {
    flex: 1,
    minHeight: 0,
    gap: spacing.md,
  },
  fixedFooter: {
    paddingTop: spacing.md,
    gap: spacing.sm,
  },
});
