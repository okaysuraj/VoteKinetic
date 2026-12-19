import { useEffect, useRef, useState } from 'react';
import { Animated, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useInterfacePreferences } from '../../context/InterfacePreferences';
import { BORDER, COLORS, FONTS, RADIUS, SHADOW, SPRING } from '../../theme';

export function SegmentedControl({
  options,
  value,
  onChange,
}: {
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
}) {
  const [width, setWidth] = useState(0);
  const position = useRef(new Animated.Value(0)).current;
  const { reduceMotion } = useInterfacePreferences();
  const index = Math.max(0, options.findIndex(option => option.value === value));

  useEffect(() => {
    const target = (index * width) / options.length;
    if (reduceMotion) {
      position.stopAnimation();
      position.setValue(target);
    } else {
      Animated.spring(position, { ...SPRING, toValue: target, useNativeDriver: Platform.OS !== 'web' }).start();
    }
  }, [index, width, options.length, reduceMotion, position]);

  return (
    <View
      style={styles.container}
      accessibilityRole="tablist"
      onLayout={event => setWidth(event.nativeEvent.layout.width - 4)}
    >
      {width > 0 && (
        <Animated.View
          pointerEvents="none"
          style={[
            styles.selection,
            {
              width: width / options.length,
              transform: [{ translateX: position }],
            },
          ]}
        />
      )}
      {options.map(option => {
        const selected = value === option.value;
        return (
          <Pressable
            key={option.value}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            onPress={() => onChange(option.value)}
            style={({ pressed }) => [styles.option, { opacity: pressed ? 0.75 : 1 }]}
          >
            <Text style={[styles.label, selected && styles.selectedLabel]}>{option.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 0,
    borderRadius: RADIUS.control,
    borderWidth: BORDER.width,
    borderColor: COLORS.wire,
    backgroundColor: COLORS.paper,
    flexDirection: 'row',
    position: 'relative',
    ...SHADOW.sm,
  },
  selection: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    backgroundColor: COLORS.ink,
    borderRadius: RADIUS.small,
  },
  option: {
    flex: 1,
    minHeight: 44,
    paddingHorizontal: 6,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    ...FONTS.monoBold,
    color: COLORS.inkSecondary,
    fontSize: 11,
    lineHeight: 15,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    textAlign: 'center',
  },
  selectedLabel: {
    color: COLORS.paper,
  },
});
