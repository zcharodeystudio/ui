import { type ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { runOnJS, useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { radii } from './theme';
import { useTheme } from './theme-context';

const TRIGGER = 96;

interface ISwipeToDeleteProps {
  children: ReactNode;
  onDelete: () => void;
  onPress?: () => void;
  disabled?: boolean;
  direction?: 'left' | 'right';
}

export function SwipeToDelete({ children, onDelete, onPress, disabled, direction = 'left' }: ISwipeToDeleteProps) {
  const theme = useTheme();
  const translateX = useSharedValue(0);
  const removing = useSharedValue(0);
  const toRight = direction === 'right';
  const pan = Gesture.Pan()
    .enabled(!disabled)
    .activeOffsetX(toRight ? 24 : -24)
    .failOffsetY([-12, 12])
    .onUpdate((event) => {
      if (removing.value) return;
      translateX.value = toRight ? Math.max(0, event.translationX) : Math.min(0, event.translationX);
    })
    .onEnd(() => {
      if (removing.value) return;
      const passed = toRight ? translateX.value > TRIGGER : translateX.value < -TRIGGER;
      if (!passed) {
        translateX.value = withSpring(0, { damping: 18, stiffness: 240 });
        return;
      }
      removing.value = 1;
      translateX.value = withTiming(toRight ? 420 : -420, { duration: 180 }, (finished) => {
        if (finished) runOnJS(onDelete)();
      });
    });
  const tap = Gesture.Tap()
    .enabled(!disabled && Boolean(onPress))
    .maxDistance(8)
    .onEnd((_event, success) => {
      if (success && onPress) runOnJS(onPress)();
    });
  const gesture = onPress ? Gesture.Simultaneous(pan, tap) : pan;
  const slideStyle = useAnimatedStyle(() => ({ transform: [{ translateX: translateX.value }] }));
  const behindStyle = useAnimatedStyle(() => ({ opacity: Math.min(1, Math.abs(translateX.value) / TRIGGER) }));
  return (
    <GestureDetector gesture={gesture}>
      <Animated.View style={[styles.wrap, { borderRadius: radii.md }]}>
        <Animated.View
          style={[
            styles.behind,
            { backgroundColor: theme.error },
            toRight ? styles.behindLeft : styles.behindRight,
            behindStyle,
          ]}
        >
          <Ionicons name="trash" size={22} color={theme.white} />
        </Animated.View>
        <Animated.View style={slideStyle}>{children}</Animated.View>
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  wrap: { overflow: 'hidden' },
  behind: {
    ...StyleSheet.absoluteFill,
    justifyContent: 'center',
  },
  behindLeft: {
    alignItems: 'flex-start',
    paddingLeft: 22,
  },
  behindRight: {
    alignItems: 'flex-end',
    paddingRight: 22,
  },
});
