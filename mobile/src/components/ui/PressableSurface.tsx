import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Animated, Platform, Pressable, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import { useInterfacePreferences } from '../../context/InterfacePreferences';
import { SPRING } from '../../theme';

interface Props extends Omit<PressableProps, 'style' | 'children'> {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  pressedScale?: number;
}

export function PressableSurface({ children, style, pressedScale = 0.98, onPressIn, onPressOut, disabled, ...props }: Props) {
  const scale = useRef(new Animated.Value(1)).current;
  const [pressed, setPressed] = useState(false);
  const { reduceMotion } = useInterfacePreferences();
  useEffect(() => { if (reduceMotion) { scale.stopAnimation(); scale.setValue(1); } }, [reduceMotion, scale]);
  const respond = (down: boolean) => {
    setPressed(down);
    // Retarget the same value so a second touch can interrupt the release spring.
    if (reduceMotion) {
      scale.stopAnimation();
      scale.setValue(1);
    } else {
      Animated.spring(scale, { ...SPRING, toValue: down ? pressedScale : 1, useNativeDriver: Platform.OS !== 'web' }).start();
    }
  };
  return (
    <Pressable
      accessibilityRole="button"
      {...props}
      disabled={disabled}
      accessibilityState={{ ...props.accessibilityState, disabled: !!disabled }}
      onPressIn={event => { respond(true); onPressIn?.(event); }}
      onPressOut={event => { respond(false); onPressOut?.(event); }}
    >
      <Animated.View style={[style, { transform: [{ scale }], opacity: disabled ? 0.45 : pressed ? 0.72 : 1 }]}>
        {children}
      </Animated.View>
    </Pressable>
  );
}
