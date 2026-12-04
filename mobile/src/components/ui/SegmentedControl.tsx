import { useEffect, useRef, useState } from 'react';
import { Animated, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useInterfacePreferences } from '../../context/InterfacePreferences';
import { COLORS, FONTS, SPRING } from '../../theme';

export function SegmentedControl({ options, value, onChange }: {
  options: { value: string; label: string }[]; value: string; onChange: (value: string) => void;
}) {
  const [width, setWidth] = useState(0);
  const position = useRef(new Animated.Value(0)).current;
  const { reduceMotion } = useInterfacePreferences();
  const index = Math.max(0, options.findIndex(option => option.value === value));
  useEffect(() => {
    const target = index * width / options.length;
    if (reduceMotion) { position.stopAnimation(); position.setValue(target); }
    else Animated.spring(position, { ...SPRING, toValue: target, useNativeDriver: Platform.OS !== 'web' }).start();
  }, [index, width, options.length, reduceMotion, position]);
  return <View style={styles.container} accessibilityRole="tablist" onLayout={event => setWidth(event.nativeEvent.layout.width - 8)}>
    {width > 0 && <Animated.View pointerEvents="none" style={[styles.selection, { width: width / options.length, transform: [{ translateX: position }] }]} />}
    {options.map(option => <Pressable key={option.value} accessibilityRole="tab" accessibilityState={{ selected: value === option.value }}
      onPress={() => onChange(option.value)} style={({ pressed }) => [styles.option, { opacity: pressed ? 0.55 : 1 }]}>
      <Text style={[styles.label, value === option.value && styles.selectedLabel]}>{option.label}</Text>
    </Pressable>)}
  </View>;
}
const styles = StyleSheet.create({
  container: { padding: 4, borderRadius: 14, backgroundColor: '#E5E5EA', flexDirection: 'row', position: 'relative' },
  selection: { position: 'absolute', top: 4, bottom: 4, left: 4, backgroundColor: COLORS.paper, borderRadius: 10,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowRadius: 3, shadowOpacity: 0.06, elevation: 1 },
  option: { flex: 1, minHeight: 44, paddingHorizontal: 4, paddingVertical: 10, alignItems: 'center', justifyContent: 'center' },
  label: { ...FONTS.sansMedium, color: COLORS.inkSecondary, fontSize: 14, lineHeight: 20, textAlign: 'center' },
  selectedLabel: { fontWeight: '600', color: COLORS.ink },
});
