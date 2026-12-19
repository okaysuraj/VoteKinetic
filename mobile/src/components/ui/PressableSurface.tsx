import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Animated, Platform, Pressable, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import { useInterfacePreferences } from '../../context/InterfacePreferences';
import { SPRING } from '../../theme';

interface Props extends Omit<PressableProps, 'style' | 'children'> {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  pressedScale?: number;
  pressOffset?: number;
}

export function PressableSurface({
  children,
  style,
  pressedScale: _pressedScale,
  pressOffset = 2,
  onPressIn,
  onPressOut,
  disabled,
  ...props
}: Props) {
  const offset = useRef(new Animated.Value(0)).current;
  const [pressed, setPressed] = useState(false);
  const { reduceMotion } = useInterfacePreferences();

  useEffect(() => {
    if (reduceMotion) {
      offset.stopAnimation();
      offset.setValue(0);
    }
  }, [reduceMotion, offset]);

  const respond = (down: boolean) => {
    setPressed(down);
    if (reduceMotion) {
      offset.stopAnimation();
      offset.setValue(0);
    } else {
      Animated.spring(offset, {
        ...SPRING,
        toValue: down ? pressOffset : 0,
        useNativeDriver: Platform.OS !== 'web',
      }).start();
    }
  };

  return (
    <Pressable
      accessibilityRole="button"
      {...props}
      disabled={disabled}
      accessibilityState={{ ...props.accessibilityState, disabled: !!disabled }}
      onPressIn={event => {
        respond(true);
        onPressIn?.(event);
      }}
      onPressOut={event => {
        respond(false);
        onPressOut?.(event);
      }}
    >
      <Animated.View
        style={[
          style,
          {
            transform: [{ translateX: offset }, { translateY: offset }],
            opacity: disabled ? 0.45 : pressed ? 0.92 : 1,
          },
        ]}
      >
        {children}
      </Animated.View>
    </Pressable>
  );
}
