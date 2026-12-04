import { useState } from 'react';
import { StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';
import { COLORS, FONTS, RADIUS } from '../../theme';
import { Search } from 'lucide-react-native';

export interface TextFieldProps extends TextInputProps { label?: string; error?: string; helperText?: string }

export function TextField({ label, error, helperText, style, onFocus, onBlur, ...props }: TextFieldProps) {
  const [focused, setFocused] = useState(false);
  return (
    <View style={styles.container}>
      {!!label && <Text style={styles.label}>{label}</Text>}
      <View>
      {!label && <View pointerEvents="none" style={styles.searchIcon}><Search size={19} color={COLORS.inkMuted} /></View>}
      <TextInput {...props} accessibilityLabel={props.accessibilityLabel || label}
        placeholderTextColor={COLORS.inkMuted} selectionColor={COLORS.civicBlue}
        onFocus={event => { setFocused(true); onFocus?.(event); }}
        onBlur={event => { setFocused(false); onBlur?.(event); }}
        style={[styles.input, !label && styles.search, focused && styles.focused, !!error && styles.invalid, style]} />
      </View>
      {!!error && <Text accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.error}>{error}</Text>}
      {!!helperText && !error && <Text style={styles.helper}>{helperText}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: '100%', gap: 8 },
  label: { ...FONTS.sansMedium, fontSize: 15, lineHeight: 20, color: COLORS.ink },
  input: { ...FONTS.sans, minHeight: 52, paddingHorizontal: 16, paddingVertical: 14, fontSize: 17,
    color: COLORS.ink, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: 'transparent',
    borderRadius: RADIUS.control, borderCurve: 'continuous' },
  focused: { borderColor: COLORS.civicBlue, backgroundColor: COLORS.paper },
  search: { backgroundColor: '#E5E5EA', paddingLeft: 44 },
  searchIcon: { position: 'absolute', left: 16, top: 16, zIndex: 1 },
  invalid: { borderColor: COLORS.civicRed, backgroundColor: COLORS.redTint },
  error: { ...FONTS.sans, fontSize: 13, lineHeight: 18, color: COLORS.civicRed },
  helper: { ...FONTS.sans, fontSize: 13, lineHeight: 18, color: COLORS.inkSecondary },
});
